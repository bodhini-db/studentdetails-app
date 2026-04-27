using Npgsql;
using studentdetails.Core.Interface;
using studentdetails.Core.Models;

namespace studentdetails.Infrastructure.Repositories
{

    public class AuthRepository : IAuthRepository
    {
        private readonly string _connectionString;

        public AuthRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("PostgresConnection")
                ?? throw new Exception("Postgres connection string missing");
        }

        public async Task<User?> GetUserAsync(string email, string password)
        {
            using var conn = new NpgsqlConnection(_connectionString);
            await conn.OpenAsync();

            var query = @"
                SELECT id, email, password, name
                FROM users
                WHERE email = @email AND password = @password
                LIMIT 1;
            ";

            using var cmd = new NpgsqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@email", email);
            cmd.Parameters.AddWithValue("@password", password);

            using var reader = await cmd.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                return new User
                {
                    Id = reader.GetInt32(0),
                    Email = reader.GetString(1),
                    Password = reader.GetString(2),
                    Name = reader.GetString(3)
                };
            }

            return null;
        }
    }
}