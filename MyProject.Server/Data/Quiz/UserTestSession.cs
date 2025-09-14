namespace MyProject.Server.Data.Quiz
{
    public class UserTestSession
    {
        public int Id { get; set; }
        public string UserId { get; set; }
        public int TestId { get; set; }
        public List<int> AnsweredQuestionIds { get; set; } = new();
    }
}
