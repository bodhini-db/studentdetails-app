
using studentdetails.Core.DTOs;  // 🔧 this was missing

namespace studentdetails.Core.Interface
{
    public interface IFileRepository
    {
        Task SaveFileAsync(string name, string type, byte[] data);
        Task<List<FileResponseDto>> GetAllAsync();
    }
}