using Microsoft.AspNetCore.Identity;
using MyProject.Server.Classes;
using MyProject.Server.Data.Quiz;

namespace MyProject.Server.Data
{
    public class ApplicationUser : IdentityUser
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public List<UserCourse> UserCourses { get; set;} = new();
        public List<UserTest> UserTests { get; set;} = new();
        public UserRank Rank { get; set; } = UserRank.Новачок;
        public string AvatarUrl { get; set; } = "/images/profile_pictures/default.png";
        public double EloRating { get; set; } = 1000.00;


        public void UpdateRank()
        {
            int totalUserTests = UserTests.Count;
            int totalUserCourses = UserCourses.Count;
            double totalUserPoints = UserTests.Sum(t => t.TotalPoints);
            double avgPoints = totalUserTests > 0 ? (totalUserPoints/totalUserTests) : 0;


            if (avgPoints > 50 * totalUserCourses && avgPoints <= 554 * totalUserCourses) Rank = UserRank.Учень;
            else if (avgPoints > 554 * totalUserCourses && avgPoints <= 1108 * totalUserCourses) Rank = UserRank.Знавець;
            else if (avgPoints > 1108 * totalUserCourses && avgPoints <= 1662 * totalUserCourses) Rank = UserRank.Майстер;
            else if (avgPoints > 1662 * totalUserCourses && avgPoints <= 2216 * totalUserCourses) Rank = UserRank.Гуру;

            UpdateAvatar();
        }

        private void UpdateAvatar()
        {
            AvatarUrl = Rank switch
            {
                UserRank.Гуру => "/images/profile_pictures/guru.png",
                UserRank.Майстер => "/images/profile_pictures/foreman.png",
                UserRank.Знавець => "/images/profile_pictures/expert.png",
                UserRank.Учень => "/images/profile_pictures/student.png",
                _ => "/images/profile_pictures/newbie.png",
            };
        }

    }
}
