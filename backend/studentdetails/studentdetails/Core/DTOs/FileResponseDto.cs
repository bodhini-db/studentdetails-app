namespace studentdetails.Core.DTOs
{
    public class FileResponseDto
    {
        public int Id { get; set; }
        public string FileName { get; set; }
        public string FileType { get; set; }
        public DateTime UploadedAt { get; set; }  // holds created_at value from DB
        public string Base64Data { get; set; }
    }
}