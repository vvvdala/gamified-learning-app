namespace MyProject.Server.Models
{
    public class AnswerRequest
    {
        public string UserId { get; set; }
        public int TestId { get; set; }
        public int QuestionId { get; set; }
        public List<int> SelectedOptions { get; set; }
    }
}
