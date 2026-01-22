using Microsoft.Identity.Client;
using System.ComponentModel.DataAnnotations;

namespace BrochureManagementApplication.Models
{
    public class Master
    {
    }

    public class Category
    {
        [Key]
        public int Id { get; set; }
        public string? Name { get; set; }
        public bool? IsActive { get; set; } = true;
        public string? CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; }
        public string? ModifiedBy { get; set; }
        public DateTime? ModifiedOn { get; set; }
    }


    public class CategoryDto
    {
        [Key]
        public int Id { get; set; }
        public string? Name { get; set; }
        public bool? IsActive { get; set; } = true;
        public string? CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; }
        public string? ModifiedBy { get; set; }
        public DateTime? ModifiedOn { get; set; }
    }

    public class Technologies
    {
        [Key]
        public int Id { get; set; }
        public string? Skills { get; set; }
        public bool? IsActive { get; set; } = true;
        public string? CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; }
        public string? ModifiedBy { get; set; }
        public DateTime? ModifiedOn { get; set; }
    }

    public class TechnologiesDto
    {
        [Key]
        public int Id { get; set; }
        public string? Skills { get; set; }
        public bool? IsActive { get; set; } = true;
        public string? CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; }
        public string? ModifiedBy { get; set; }
        public DateTime? ModifiedOn { get; set; }
    }

}


