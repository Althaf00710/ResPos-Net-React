using System.ComponentModel.DataAnnotations;

namespace ResServer.Models
{
    public class TransactionCategory
    {
        [Key]
        public int TransactionCategoryId { get; set; } 

        [Required]
        [StringLength(100)]
        public string Name { get; set; }  

        [Required]
        public TransactionType TransactionType { get; set; }

        [StringLength(500)]
        public string? Description { get; set; }  // Optional 
    }

    public enum TransactionType
    {
        Income,
        Expense
    }
}
