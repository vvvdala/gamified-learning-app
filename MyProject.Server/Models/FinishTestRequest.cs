namespace MyProject.Server.Models
{
    public class FinishTestRequest
    {
        public string UserId { get; set; }
        public int TestId { get; set; }
        public int CorrectAnswers { get; set; }
        public int TimeSpentInSeconds { get; set; }
        public int Points { get; set; }

    }
}
