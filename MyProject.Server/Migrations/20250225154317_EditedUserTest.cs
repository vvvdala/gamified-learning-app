using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MyProject.Server.Migrations
{
    /// <inheritdoc />
    public partial class EditedUserTest : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<double>(
                name: "Progress",
                table: "UserTests",
                type: "float",
                nullable: false,
                defaultValue: 0.0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Progress",
                table: "UserTests");
        }
    }
}
