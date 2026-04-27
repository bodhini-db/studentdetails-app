using Microsoft.EntityFrameworkCore;
using studentdetails.Core.Interface;
using studentdetails.Core.Models;

using Npgsql;

namespace studentdetails.Infrastructure.Repositories
{
    public class StudentRepository : IStudent
    {
        private readonly string _connectionString;

        public StudentRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("PostgresConnection")
                ?? throw new Exception("Postgres connection string missing");
        }

        // GET ALL
        public async Task AddAsync(StudentCreateDto student)
        {
            using var conn = new NpgsqlConnection(_connectionString);
            await conn.OpenAsync();

            var query = @"
            INSERT INTO students (rollnumber, name, age, course, email)
            VALUES (@roll, @name, @age, @course, @email);
        ";

            using var cmd = new NpgsqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@roll", student.RollNumber);
            cmd.Parameters.AddWithValue("@name", student.Name);
            cmd.Parameters.AddWithValue("@age", student.Age);
            cmd.Parameters.AddWithValue("@course", student.Course);
            cmd.Parameters.AddWithValue("@email", student.Email);

            await cmd.ExecuteNonQueryAsync();
        }

        public async Task<List<Student>> GetAllAsync()
        {
            var students = new List<Student>();

            using var conn = new NpgsqlConnection(_connectionString);
            await conn.OpenAsync();

            var cmd = new NpgsqlCommand(
                "SELECT id, rollnumber, name, age, course, email FROM students",
                conn);

            using var reader = await cmd.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                students.Add(new Student
                {
                    Id = reader.GetInt64(0),
                    RollNumber = reader.GetInt64(1),
                    Name = reader.GetString(2),
                    Age = reader.GetInt32(3),
                    Course = reader.GetString(4),
                    Email = reader.GetString(5)
                });
            }

            return students;
        }

        // DELETE
        public async Task DeleteAsync(long id)
        {
            const string query = "DELETE FROM students WHERE id = @id";

            await using var conn = new NpgsqlConnection(_connectionString);
            await conn.OpenAsync();

            await using var cmd = new NpgsqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@id", id);

            await cmd.ExecuteNonQueryAsync();
        }
    }
}