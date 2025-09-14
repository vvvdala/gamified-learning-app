namespace MyProject.Server.Data.Quiz
{
    public class UserTest
    {
        public int Id { get; set; }
        public string UserId { get; set; }
        public ApplicationUser User { get; set; }
        public int TestId { get; set; }
        public Test Test { get; set; }
        public int PassingTimeInSeconds { get; set; }
        public int AttemptNumber { get; set; }
        public int NumberOfCorrectAnswers {  get; set; }
        public double TotalPoints {  get; set; }
        public double Progress { get; set; } = 0;

    }
}
