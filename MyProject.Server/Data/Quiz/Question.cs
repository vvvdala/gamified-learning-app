namespace MyProject.Server.Data.Quiz
{
    public class Question
    {
        public int Id { get; set; }
        public string Text { get; set; }
        public string? Picture { get; set; }
        public List<string> Options { get; set; } = new();
        public List<int> CorrectOption { get; set; } = new();
        public bool IsMultipleChoice => CorrectOption.Count > 1;
        public int DifficultyRating { get; set; }
        public int TestId { get; set; }
        public Test Test { get; set; }

    }
}
