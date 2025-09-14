using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MyProject.Server.Migrations
{
    /// <inheritdoc />
    public partial class EditedDB3 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "EloRating",
                table: "UserTests");

            migrationBuilder.DropColumn(
                name: "PassingTime",
                table: "UserTests");

            migrationBuilder.AddColumn<int>(
                name: "PassingTimeInSeconds",
                table: "UserTests",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PassingTimeInSeconds",
                table: "UserTests");

            migrationBuilder.AddColumn<double>(
                name: "EloRating",
                table: "UserTests",
                type: "float",
                nullable: false,
                defaultValue: 0.0);

            migrationBuilder.AddColumn<TimeSpan>(
                name: "PassingTime",
                table: "UserTests",
                type: "time",
                nullable: false,
                defaultValue: new TimeSpan(0, 0, 0, 0, 0));
        }
    }
}
