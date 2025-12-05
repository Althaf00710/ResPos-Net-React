using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace ResServer.Models
{
    public class Review
    {
        [Key]
        public int Id { get; set; }  

        [Required]
        public int CustomerId { get; set; }

        [JsonIgnore]
        public Customer Customer { get; set; } 

        [Required]
        public int OrderId { get; set; }  

        [JsonIgnore]
        public Order Order { get; set; }  

        [Required]
        [Range(1, 5)]
        public int Rating { get; set; }  

        [StringLength(300)]
        public string ReviewText { get; set; }  

        [Required]
        public DateTime ReviewDate { get; set; }  

        public bool IsApproved { get; set; }
    }
}
