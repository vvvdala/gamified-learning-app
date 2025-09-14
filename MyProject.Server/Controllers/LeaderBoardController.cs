using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MyProject.Server.Data;

namespace MyProject.Server.Controllers
{
    [ApiController]
    [Route("api/leaders")]
    public class LeaderBoardController : Controller
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;

        public LeaderBoardController(ApplicationDbContext context, UserManager<ApplicationUser> userManage)
        {
            _context = context;
            _userManager = userManage;
        }

        [HttpGet("get-leaderboard/{courseName}")]
        public async Task<IActionResult> GetLeaderBoard(string courseName)
        {
            var course = await _context.Courses
                .Include(c => c.Topics)
                .ThenInclude(c => c.Subtopics)
                .ThenInclude(c => c.Test)
                .FirstOrDefaultAsync(c => c.Name == courseName);

            if (course == null) 
            {
                return BadRequest("Курс не знайдено");
            }

            var users = await _context.UserCourses
                .Where(uc => uc.CourseId == course.Id)
                .Include(uc => uc.User)
                .ThenInclude(u => u.UserTests)
                .Select(uc => uc.User)
                .ToListAsync();

            var filteredUsers = new List<ApplicationUser>();
            foreach (var user in users)
            {
                if (await _userManager.IsInRoleAsync(user, "User"))
                {
                    filteredUsers.Add(user);
                }
            }

            var courseTestIds = course.Topics
                .SelectMany(t => t.Subtopics)
                .Select(t => t.Test.Id)
                .ToHashSet();

            var leaderboard = filteredUsers
                .Select(user => new
                {
                    UserId = user.Id,
                    FullName = user.FirstName + " " + user.LastName,
                    TotalPoints = Math.Round(user.UserTests
                    .Where(p => courseTestIds.Contains(p.TestId))
                    .Sum(uc => uc.TotalPoints), 2),
                    Rank = user.Rank.ToString(),
                    AvatarUrl = user.AvatarUrl,
                })
                .OrderByDescending(uc => uc.TotalPoints)
                .ToList();

            return Ok(leaderboard);

        }
    }
}
