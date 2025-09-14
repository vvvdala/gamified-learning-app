namespace MyProject.Server.Data.Quiz
{
    public class Topic
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int CourseId { get; set; }
        public Course Course { get; set; }
        public List<Subtopic> Subtopics { get; set; } = new();
    }
}
