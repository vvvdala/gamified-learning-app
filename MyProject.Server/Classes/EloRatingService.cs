namespace MyProject.Server.Classes
{
    public class EloRatingService
    {
        private const double K = 32.00;

        public double UpdateUserRating(double userRating, double questionDifficulty, bool isCorrect)
        {
            double expectedScore = 1.0 / (1.0 + Math.Pow(10, (questionDifficulty - userRating) / 400));
            double actualScore = isCorrect ? 1.0 : 0.0;
            return userRating + K * (actualScore - expectedScore);
        }

    }
}
