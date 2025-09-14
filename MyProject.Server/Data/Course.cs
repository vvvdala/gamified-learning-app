using MyProject.Server.Data.Quiz;

namespace MyProject.Server.Data
{
    public class Course
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string? Picture { get; set; }
        public List<UserCourse> UserCourses { get; set; } = new();
        public List<Topic> Topics { get; set; } = new();
    }
}
