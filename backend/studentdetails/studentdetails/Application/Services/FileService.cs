using Microsoft.EntityFrameworkCore;
using studentdetails.Core.DTOs;
using studentdetails.Core.Interface;

namespace studentdetails.Application.Services
{
    public class FileService
    {
        private readonly IFileRepository _repo;

        public FileService(IFileRepository repo)
        {
            _repo = repo;
        }

        public async Task UploadAsync(FileUploadDto dto)
        {
            if (string.IsNullOrEmpty(dto.Base64Data))
                throw new Exception("Base64 data is empty");

            byte[] fileBytes;

            try
            {
                fileBytes = Convert.FromBase64String(dto.Base64Data);
            }
            catch
            {
                throw new Exception("Invalid Base64 format");
            }

            await _repo.SaveFileAsync(dto.FileName, dto.FileType, fileBytes);
        }
        public async Task<List<FileResponseDto>> GetAllAsync()
        {
            return await _repo.GetAllAsync();
        }
    }
}