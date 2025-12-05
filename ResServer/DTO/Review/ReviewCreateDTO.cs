using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.Review
{
    public class ReviewCreateDTO
    {
        public int CustomerId { get; set; }

        public int OrderId { get; set; }

        [Required]
        [Range(1, 5)]
        public int Rating { get; set; }

        [StringLength(300)]
        public string ReviewText { get; set; }

    }
}
