namespace MyProject.Server.Data.Quiz
{
    public class Subtopic
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int TopicId { get; set; }
        public Topic Topic { get; set; }
        public Test Test { get; set; }
        public string Content { get; set; }

    }
}
