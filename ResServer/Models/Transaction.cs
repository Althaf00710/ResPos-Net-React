using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using UserService.Models;

namespace ResServer.Models
{
    public class Transaction
    {
        [Key]
        public int Id { get; set; }  

        [Required]
        public DateTime Date { get; set; } = DateTime.Now;

        [Required]
        public decimal Amount { get; set; }  // Amount of the transaction

        [Required]
        public int TransactionCategoryId { get; set; }  // Foreign key to TransactionCategory

        [JsonIgnore]
        public TransactionCategory TransactionCategory { get; set; }  // Navigation property

        [StringLength(250)]
        public string Description { get; set; }

        [Required]
        public int UserId { get; set; }

		[JsonIgnore]
		public User User { get; set; }
    }
}
