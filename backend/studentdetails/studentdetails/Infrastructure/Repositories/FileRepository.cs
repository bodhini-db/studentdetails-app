using Microsoft.Extensions.Configuration;
using Npgsql;
using studentdetails.Core.DTOs;
using studentdetails.Core.Interface;

namespace studentdetails.Infrastructure.Repositories
{
    public class FileRepository : IFileRepository
    {
        private readonly string _conn;

        public FileRepository(IConfiguration config)
        {
            _conn = config.GetConnectionString("PostgresConnection")!;
        }

        public async Task SaveFileAsync(string name, string type, byte[] data)
        {
            using var conn = new NpgsqlConnection(_conn);
            await conn.OpenAsync();

            var cmd = new NpgsqlCommand(
                "INSERT INTO files (file_name, file_type, file_data) VALUES (@n,@t,@d)", conn);

            cmd.Parameters.AddWithValue("@n", name);
            cmd.Parameters.AddWithValue("@t", type);
            cmd.Parameters.AddWithValue("@d", data);

            await cmd.ExecuteNonQueryAsync();
        }

        public async Task<List<FileResponseDto>> GetAllAsync()
        {
            var result = new List<FileResponseDto>();

            using var conn = new NpgsqlConnection(_conn);
            await conn.OpenAsync();

            var cmd = new NpgsqlCommand(
                "SELECT id, file_name, file_type, created_at, file_data FROM files ORDER BY id DESC", conn); // 🔧 created_at

            using var reader = await cmd.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                var bytes = (byte[])reader["file_data"];
                result.Add(new FileResponseDto
                {
                    Id = reader.GetInt32(0),
                    FileName = reader.GetString(1),
                    FileType = reader.GetString(2),
                    UploadedAt = reader.GetDateTime(3),  // maps created_at → UploadedAt
                    Base64Data = Convert.ToBase64String(bytes)
                });
            }

            return result;
        }
    }
}