using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MyProject.Server.Data;
using MyProject.Server.Data.Quiz;

namespace MyProject.Server.Controllers
{
    [ApiController]
    [Route("api/data")]
    public class DataController : Controller
    {
        private readonly ApplicationDbContext _context;

        public DataController(ApplicationDbContext context) 
        { 
            _context = context;
        }

        [HttpGet("get-test-conspect/{subtopicId}")]
        public async Task<IActionResult> GetSubtopicForTest(int subtopicId)
        {
            var test = await _context.Tests.FirstOrDefaultAsync(t => t.SubtopicId == subtopicId);

            if (test == null)
            {
                return BadRequest("Не вдалося перейти до тесту.");
            }

            return Ok(test.Id);
        }


        [HttpGet("get-subtopic-content/{subtopicId}")]
        public async Task<IActionResult> GetSubtopicContent(int subtopicId)
        {
            var subtopic = await _context.Subtopics.FirstOrDefaultAsync(s => s.Id == subtopicId);

            if (subtopic == null) 
            {
                return BadRequest("Не вдалося завантажити контент.");
            }

            string filePath = Path.Combine(Directory.GetCurrentDirectory(), "Data", "Pictures", subtopic.Content);

            if (!System.IO.File.Exists(filePath))
            {
                return NotFound(new { error = "Конспект не знайдено" });
            }

            string content = System.IO.File.ReadAllText(filePath);
            return Content(content, "text/html");
        }

        [HttpGet("get-test-progress/{userId}/{testId}")]
        public async Task<IActionResult> GetTestProgress(string userId, int testId)
        {
            var userTest = await _context.UserTests.FirstOrDefaultAsync(ut => ut.UserId == userId && ut.TestId == testId);
            if (userTest == null) {
                return Ok(new { testProgress = 0 });
            }

           return Ok(new {testProgress = userTest.Progress});
        }

        [HttpGet("get-userData/{userId}")]
        public async Task<IActionResult> GetUserData(string userId)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId);

            if (user == null)
            {
                return BadRequest("Користувача не знайдено.");
            }

            return Ok(new {avatarUrl = user.AvatarUrl, rank = user.Rank.ToString(), firstName = user.FirstName, lastName = user.LastName});
        }

        [HttpGet("get-test/{id}")]
        public async Task<IActionResult> GetTestById(string id, string userId)
        {
            if (string.IsNullOrEmpty(id))
            {
                return BadRequest("Неправильний id.");
            }

            if(!int.TryParse(id, out var testId))
            {
                return BadRequest("Невірний формат id.");
            }

            var test = await _context.Tests.FirstOrDefaultAsync(t => t.Id == testId);

            if (test == null)
            {
                return NotFound("Тест не знайдено.");
            }

            var userTest = await _context.UserTests.
                FirstOrDefaultAsync(ut => ut.UserId == userId && ut.TestId == testId);

            if (userTest == null) 
            {
                return Ok(new { test, canStartTest = true, attemptNumber = 0 });
            }

            if(userTest.AttemptNumber >= test.NumberOfAttempts)
            {
                return Ok(new { test, canStartTest = false, attemptNumber = userTest.AttemptNumber });
            }

            return Ok(new { test, canStartTest = true, attemptNumber = userTest.AttemptNumber });
        }

        [HttpGet("get-course/{name}")]
        public async Task<IActionResult> GetCourseByName(string name)
        {
            if (string.IsNullOrEmpty(name))
            {
                return BadRequest("Назва курсу не може бути порожньою.");
            }

            try
            {
                var course = _context.Courses
                    .Include(c => c.Topics)
                    .ThenInclude(t => t.Subtopics)
                    .ThenInclude(st => st.Test) 
                    .FirstOrDefault(c => c.Name == name);

                if (course == null)
                {
                    return NotFound("Курс не знайдено.");
                }

                return Ok(course);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Помилка отримання курсу: {ex.Message}");
                return StatusCode(500, "Внутрішня помилка сервера");
            }
        }

       
        [HttpPost("add-courses")]
        public async Task<IActionResult> AddCourses([FromBody] Models.AddCourseModel model)
        {
            if (model == null || string.IsNullOrEmpty(model.Name)) 
            { 
                return BadRequest("Невалідна інформація");
            }

            var course = new Course { Name = model.Name, Picture = model.Picture };

            _context.AddAsync(course);
            await _context.SaveChangesAsync();

            return Ok(new {message="Курс успішно додано!"});
        }

        [HttpPost("add-topic")]
        public async Task<IActionResult> AddTopic([FromBody] Models.AddTopicModel model)
        {
            if (model == null || string.IsNullOrEmpty(model.Name))
            {
                return BadRequest("Невалідна інформація");
            }

            var course = await _context.Courses.FirstOrDefaultAsync(c => c.Id == model.CourseId);
            if (course == null)
            {
                return NotFound("Курс не знайдено.");
            }

            var topic = new Topic
            {
                Name = model.Name,
                CourseId = model.CourseId,
            };

            _context.Add(topic);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Тему успішно додано!" });
        }

        [HttpPost("add-subtopic")]
        public async Task<IActionResult> AddSubtopic([FromBody] Models.AddSubtopicModel model)
        {
            if (model == null || string.IsNullOrEmpty(model.Name))
            {
                return BadRequest("Невалідна інформація");
            }

            var topic = await _context.Topics.FirstOrDefaultAsync(t => t.Id == model.TopicId);
            if (topic == null)
            {
                return NotFound("Тема не знайдена.");
            }

            var subtopic = new Subtopic
            {
                Name = model.Name,
                TopicId = model.TopicId,
                Content = model.Content,
            };

            _context.Add(subtopic);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Підтему успішно додано!" });
        }

        [HttpPost("add-test")]
        public async Task<IActionResult> AddTest([FromBody] Models.AddTestModel model)
        {
            if (model == null || string.IsNullOrEmpty(model.Name) || model.SubtopicId <= 0)
            {
                return BadRequest("Невалідні дані для тесту.");
            }

            bool isContain = await _context.Tests.AnyAsync(t => t.SubtopicId == model.SubtopicId);

            if (isContain)
            {
                return BadRequest("Тест для цієї підтеми вже існує! Оберіть іншу.");
            }
    
            var test = new Test
            {
                Name = model.Name,
                NumberOfQuestions = model.NumberOfQuestions,
                SubtopicId = model.SubtopicId,
                Duration = model.Duration,
                NumberOfAttempts = model.NumberOfAttempts
            };

            _context.Tests.Add(test);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Тест успішно додано!" });
        }


        [HttpPost("add-question")]
        public async Task<IActionResult> AddQuestion([FromBody] Models.AddQuestionModel model)
        {
            if (model == null || string.IsNullOrEmpty(model.Text) || model.TestId <= 0)
            {
                return BadRequest("Невалідні дані для питання.");
            }

            var question = new Question
            {
                Text = model.Text,
                Picture = model.Picture,
                Options = model.Options,
                CorrectOption = model.CorrectOption,
                DifficultyRating = model.DifficultyRating,
                TestId = model.TestId
            };

            _context.Questions.Add(question);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Питання успішно додано!" });
        }



        [HttpGet("get-courses")]
        public async Task<IActionResult> GetCourses()
        {
            var courses = await _context.Courses.ToListAsync();
            return Ok(courses);
        }


        [HttpGet("get-topics")]
        public async Task<IActionResult> GetTopics()
        {
            var topics = await _context.Topics.ToListAsync();
            return Ok(topics);
        }

        [HttpGet("get-subtopics")]
        public async Task<IActionResult> GetSubtopics()
        {
            var subtopics = await _context.Subtopics.ToListAsync();
            return Ok(subtopics);
        }

        [HttpGet("get-tests")]
        public async Task<IActionResult> GetTests()
        {
            var tests = await _context.Tests.ToListAsync();
            return Ok(tests);
        }

        


    }
}
