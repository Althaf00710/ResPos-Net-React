using Microsoft.EntityFrameworkCore;
using ProductService.Models;
using ResServer.Models;
using UserService.Models;

namespace ResServer.Services
{
	public class Dbconfig : DbContext
	{
		public Dbconfig(DbContextOptions options) : base(options)
		{
		}

		public DbSet<User> Users { get; set; }
		public DbSet<Role> Roles { get; set; }
		public DbSet<Transaction> Transactions { get; set; }
		public DbSet<TransactionCategory> TransactionCategories { get; set; }
		public DbSet<Review> Reviews { get; set; }
		public DbSet<Order> Orders { get; set; }
		public DbSet<OrderItem> OrderItems { get; set; }
		public DbSet<Customer> Customers { get; set; }
		public DbSet<CustomerAddress> CustomerAddresses { get; set; }
		public DbSet<ChatSession> ChatSessions { get; set; }
		public DbSet<ChatMessage> ChatMessages { get; set; }
		public DbSet<InitialCashBalance> InitialCashBalances { get; set; }
		public DbSet<BankTransaction> BankTransactions { get; set; }
		public DbSet<BankAccount> BankAccounts { get; set; }
		public DbSet<Category> Categories { get; set; }
		public DbSet<SubCategory> SubCategories { get; set; }
		public DbSet<FoodItem> FoodItems { get; set; }
		public DbSet<Package> Packages { get; set; }
		public DbSet<PackageItem> PackageItems { get; set; }
		public DbSet<DeliveryAddress> DeliveryAddress { get; set; }
		public DbSet<BusinessSettings> BusinessSettings { get; set; }

		protected override void OnModelCreating(ModelBuilder modelBuilder)
		{
			// User and Role
			modelBuilder.Entity<User>()
				.HasOne(u => u.Role)
				.WithMany()
				.HasForeignKey(u => u.RoleId)
				.OnDelete(DeleteBehavior.Restrict);

			// Transaction and User
			modelBuilder.Entity<Transaction>()
				.HasOne(t => t.User)
				.WithMany()
				.HasForeignKey(t => t.UserId)
				.OnDelete(DeleteBehavior.Restrict);

			// Transaction and TransactionCategory
			modelBuilder.Entity<Transaction>()
				.HasOne(t => t.TransactionCategory)
				.WithMany()
				.HasForeignKey(t => t.TransactionCategoryId)
				.OnDelete(DeleteBehavior.Restrict);

			// Order and OrderItem
			modelBuilder.Entity<Order>()
				.HasMany(o => o.OrderItems)
				.WithOne(oi => oi.Order)
				.HasForeignKey(oi => oi.OrderId)
				.OnDelete(DeleteBehavior.Cascade);

			// Order and Customer
			modelBuilder.Entity<Order>()
				.HasOne(o => o.Customer)
				.WithMany(c => c.Orders)
				.HasForeignKey(o => o.CustomerId)
				.OnDelete(DeleteBehavior.Restrict);

			// SubCategory and Category
			modelBuilder.Entity<SubCategory>()
				.HasOne(sc => sc.Category)
				.WithMany(c => c.SubCategories)
				.HasForeignKey(sc => sc.CategoryId)
				.OnDelete(DeleteBehavior.Restrict);

			// SubCategory and FoodItem
			modelBuilder.Entity<SubCategory>()
				.HasMany(sc => sc.FoodItems)
				.WithOne(fi => fi.SubCategory)
				.HasForeignKey(fi => fi.SubcategoryId)
				.OnDelete(DeleteBehavior.Restrict);

			// Package and PackageItem
			modelBuilder.Entity<Package>()
				.HasMany(p => p.PackageItems)
				.WithOne(pi => pi.Package)
				.HasForeignKey(pi => pi.PackageId)
				.OnDelete(DeleteBehavior.Cascade);

			// PackageItem and FoodItem
			modelBuilder.Entity<PackageItem>()
				.HasOne(pi => pi.FoodItem)
				.WithMany()
				.HasForeignKey(pi => pi.FoodItemId)
				.OnDelete(DeleteBehavior.Restrict);

			// ChatSession and ChatMessage
			modelBuilder.Entity<ChatMessage>()
				.HasOne(cm => cm.ChatSession)
				.WithMany(cs => cs.Messages)
				.HasForeignKey(cm => cm.ChatSessionId)
				.OnDelete(DeleteBehavior.Cascade);

			// ChatSession, Customer, and Admin
			modelBuilder.Entity<ChatSession>()
				.HasOne(cs => cs.Customer)
				.WithMany()
				.HasForeignKey(cs => cs.CustomerId)
				.OnDelete(DeleteBehavior.Restrict);

			modelBuilder.Entity<ChatSession>()
				.HasOne(cs => cs.User)
				.WithMany()
				.HasForeignKey(cs => cs.AdminId)
				.OnDelete(DeleteBehavior.Restrict);

			// ChatMessage, Customer, and Admin
			modelBuilder.Entity<ChatMessage>()
				.HasOne(cm => cm.Customer)
				.WithMany()
				.HasForeignKey(cm => cm.CustomerId)
				.OnDelete(DeleteBehavior.Restrict);

			modelBuilder.Entity<ChatMessage>()
				.HasOne(cm => cm.User)
				.WithMany()
				.HasForeignKey(cm => cm.UserId)
				.OnDelete(DeleteBehavior.Restrict);

			modelBuilder.Entity<DeliveryAddress>(entity =>
			{
				entity.HasKey(e => e.Id);

                modelBuilder.Entity<Order>()
				   .HasOne(o => o.DeliveryAddress)
				   .WithOne(da => da.Order)
				   .HasForeignKey<DeliveryAddress>(da => da.OrderId)
				   .OnDelete(DeleteBehavior.Cascade);


                entity.HasOne(e => e.CustomerAddress)
					.WithMany()  // Assuming 1-to-many or optional relationship
					.HasForeignKey(e => e.CustomerAddressId)
					.OnDelete(DeleteBehavior.Restrict);  // Prevent deletion of CustomerAddress if used in DeliveryAddress
			});
		}
	}
}
