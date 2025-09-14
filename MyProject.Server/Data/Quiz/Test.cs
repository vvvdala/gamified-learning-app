using Microsoft.AspNetCore.Mvc.ModelBinding;

namespace MyProject.Server.Data.Quiz
{
    public class Test
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public List<Question> Questions { get; set; } = new();
        public List<UserTest> UserTests { get; set; } = new();
        public int NumberOfQuestions { get; set; }
        public int SubtopicId { get; set; }
        public Subtopic Subtopic { get; set; }
        public int NumberOfAttempts { get; set; }
        public int Duration { get; set; }
    }
}
