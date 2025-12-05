namespace ResServer.Models
{
    public class BusinessSettings
    {
        public int Id { get; set; }

        public string Monday { get; set; }

        public string Tuesday { get; set; }

        public string Wednesday { get; set;}

        public string Thursday { get; set; }

        public string Friday { get; set; }

        public string Saturday { get;set; }

        public string? Sunday { get; set; }

        public string Address { get; set; }

        public string Phone { get; set; }

        public string? Email { get; set; }

        public string? CompanyImgUrl { get; set; }

        public string? DisplayImgUrl { get; set; }
        public decimal ServiceCharge { get; set; }
        public decimal DeliveryCharge { get; set; }

    }
}
