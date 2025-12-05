namespace ResServer.DTO.Review
{
    public class ReviewViewDTO
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string OrderIdentifier { get; set; }
        public int Rating { get; set; }
        public string ReviewText { get; set; }
        public DateTime ReviewDate { get; set; }
        public bool IsApproved { get; set; }
    }
}
