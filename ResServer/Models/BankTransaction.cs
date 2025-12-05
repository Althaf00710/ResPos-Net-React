using System.ComponentModel.DataAnnotations;

namespace ResServer.Models
{
    public class BankTransaction
    {
        [Key]
        public int BankTransactionId { get; set; }  

        [Required]
        public DateTime TransactionDate { get; set; } 

        [Required]
        public decimal Amount { get; set; }  

        [Required]
        [StringLength(50)]
        public string TransactionType { get; set; }  //Deposit or Withdrawal

        [Required]
        public int BankAccountId { get; set; }  

        public BankAccount BankAccount { get; set; } 

        [StringLength(500)]
        public string Description { get; set; }
    }
}
