using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MyProject.Server.Migrations
{
    /// <inheritdoc />
    public partial class EditedSubtopic : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Content",
                table: "Subtopics",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Content",
                table: "Subtopics");
        }
    }
}
