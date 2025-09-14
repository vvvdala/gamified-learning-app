using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MyProject.Server.Classes;
using MyProject.Server.Data;
using MyProject.Server.Data.Quiz;
using MyProject.Server.Models;

namespace MyProject.Server.Controllers
{
    [ApiController]
    [Route("api/passing")]
    public class TestingController : Controller
    {
        private readonly ApplicationDbContext _context;
        private readonly EloRatingService _ratingService;
        private readonly UserManager<ApplicationUser> _userManager;

        public TestingController(ApplicationDbContext context, 
                                 EloRatingService ratingService, 
                                 UserManager<ApplicationUser> userManager) 
        { 
            _context = context;
            _ratingService = ratingService;
            _userManager = userManager;
        }

        [HttpPost("finish-test")]
        public async Task<IActionResult> FinishTest([FromBody] FinishTestRequest testRequest)
        {
            var test = await _context.Tests
                .Include(t => t.Subtopic)
                .ThenInclude(s => s.Topic)
                .ThenInclude(t => t.Course)
                .FirstOrDefaultAsync(t => t.Id == testRequest.TestId);
            
            if (test == null) 
            {
                return BadRequest("Тест не знайдено.");
            }

            var course = test.Subtopic?.Topic?.Course?.Name;

            var userTest = await _context.UserTests
                .FirstOrDefaultAsync(ut => ut.TestId == testRequest.TestId && ut.UserId == testRequest.UserId);

            int attemptNumber = userTest?.AttemptNumber ?? 0;
            attemptNumber++;

            int maxTestTime = test.Duration * 60; 
            double timeMultiplier = 1 + ((double)(maxTestTime - testRequest.TimeSpentInSeconds) / maxTestTime);
            double attemptPenalty = attemptNumber > 0 ? attemptNumber : 1;
            double finalScore = Math.Round((testRequest.Points * timeMultiplier) / attemptPenalty, 2);

            double testProgress = Math.Round((double)testRequest.CorrectAnswers / test.NumberOfQuestions * 100, 2);

            if (userTest == null) 
            {
                userTest = new UserTest
                {
                    UserId = testRequest.UserId,
                    TestId = testRequest.TestId,
                    PassingTimeInSeconds = testRequest.TimeSpentInSeconds,
                    AttemptNumber = attemptNumber,
                    NumberOfCorrectAnswers = testRequest.CorrectAnswers,
                    TotalPoints = finalScore,
                    Progress = testProgress,
                };

                _context.UserTests.Add(userTest);
            }
            else
            {
                userTest.PassingTimeInSeconds = testRequest.TimeSpentInSeconds;
                userTest.AttemptNumber = attemptNumber;
                userTest.NumberOfCorrectAnswers = testRequest.CorrectAnswers;
                userTest.TotalPoints = finalScore;
                userTest.Progress = testProgress;
            }

            var session = await _context.UserTestSessions
                .FirstOrDefaultAsync(s => s.UserId == testRequest.UserId && s.TestId == testRequest.TestId);

            if (session != null) 
            { 
                _context.UserTestSessions.Remove(session);
            }

            var user = await _context.Users
                .Include(u => u.UserCourses)  
                .Include(u => u.UserTests)     
                .FirstOrDefaultAsync(u => u.Id == testRequest.UserId);

            if (user == null)
            {
                return BadRequest("Користувача не знайдено.");
            }

            user.UpdateRank();
                
            await _context.SaveChangesAsync();

            return Ok(new
            {
                correctAnswers = userTest.NumberOfCorrectAnswers,
                timePassed = userTest.PassingTimeInSeconds,
                finalScore,
                courseName = course,
            });
        }

        [HttpPost("submit-answer")]
        public async Task<IActionResult> SubmitAnswer([FromBody] AnswerRequest answerRequest)
        {
            var question = await _context.Questions.FindAsync(answerRequest.QuestionId);

            if (question == null)
            {
                return NotFound("Питання не було знайдено.");
            }

            bool isCorrect = false;

            if (!question.IsMultipleChoice)
            {
                isCorrect = question.CorrectOption.Count == 1 &&
                    question.CorrectOption.Contains(answerRequest.SelectedOptions.FirstOrDefault());
            }
            else
            {
                isCorrect = !answerRequest.SelectedOptions.Except(question.CorrectOption).Any() &&
                    !question.CorrectOption.Except(answerRequest.SelectedOptions).Any();
            }

            var user = await _userManager.FindByIdAsync(answerRequest.UserId);

            user.EloRating = Math.Round(_ratingService.UpdateUserRating(user.EloRating, question.DifficultyRating, isCorrect), 2);

            var session = await _context.UserTestSessions
                .FirstOrDefaultAsync(s => s.UserId == answerRequest.UserId && s.TestId == answerRequest.TestId);

            if (session != null)
            {
                session.AnsweredQuestionIds.Add(question.Id);
            }

            await _context.SaveChangesAsync();

            return Ok(new { newRating = user.EloRating, isCorrect });
        }

        [HttpGet("next-question/{userId}/{testId}")]
        public async Task<IActionResult> GetNextQuestion(string userId, int testId)
        {
            if(string.IsNullOrEmpty(userId) || testId == 0)
            {
                return BadRequest("Неправильний айді.");
            }

            var user = await _userManager.FindByIdAsync(userId);

            var session = await _context.UserTestSessions.FirstOrDefaultAsync(s => s.UserId == userId && s.TestId == testId);

            if (session == null) 
            { 
                session = new UserTestSession { TestId = testId, UserId = userId };
                _context.UserTestSessions.Add(session);
                await _context.SaveChangesAsync();
            }
            
            var nextQuestion = await _context.Questions
                .Where(q => q.TestId == testId && !session.AnsweredQuestionIds.Contains(q.Id))
                .OrderBy(q => Math.Abs(q.DifficultyRating - user.EloRating))
                .FirstOrDefaultAsync();

            if (nextQuestion == null)
            {
                return NotFound("Більше нема питань.");
            }

            return Ok(new
            {
                id = nextQuestion.Id,
                text = nextQuestion.Text,
                picture = nextQuestion.Picture,
                options = nextQuestion.Options,
                correctOption = nextQuestion.CorrectOption,
                isMultipleChoice = nextQuestion.IsMultipleChoice,
                difficultyRating = nextQuestion.DifficultyRating,
                testId = nextQuestion.TestId
            });
        }

        

    }
}
