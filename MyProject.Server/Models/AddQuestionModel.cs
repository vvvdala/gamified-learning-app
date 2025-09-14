namespace MyProject.Server.Models
{
    public class AddQuestionModel
    {
        public string Text { get; set; }
        public string? Picture { get; set; }
        public List<string> Options { get; set; } = new();
        public List<int> CorrectOption { get; set; } = new();
        public int DifficultyRating { get; set; }
        public int TestId { get; set; }
    }
}
