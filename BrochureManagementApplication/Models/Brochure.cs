using Microsoft.Identity.Client;
using System.ComponentModel.DataAnnotations;

namespace BrochureManagementApplication.Models
{

    public class Brochure
    {
        [Key]
        public int Id { get; set; }
        public string? BrochureTitle { get; set; }
        public string? KeyFeatures { get; set; }
        public string? Benefits { get; set; }
        public string? ShortDescription { get; set; }
        public string? Technologies { get; set; }
        public string? AboutTheProduct { get; set; }
        public string? Category { get; set; }
        public string? Link { get; set; }
        public string? Badge { get; set; }
        public string? ImagePath { get; set; }
        public string? ImgageDbPath { get; set; }
        public bool? IsActive { get; set; } = true;
        public string? CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; }
        public string? ModifiedBy { get; set; }
        public DateTime? ModifiedOn { get; set; }
    }


    public class BrochureDto
    {
        [Key]
        public int Id { get; set; }
        public string? BrochureTitle { get; set; }
        public string? KeyFeatures { get; set; }
        public string? Benefits { get; set; }
        public string? ShortDescription { get; set; }
        public string? Technologies { get; set; }
        public string? AboutTheProduct { get; set; }
        public string? Category { get; set; }
        public string? Link { get; set; }
        public string? Badge { get; set; }
        public bool? IsActive { get; set; } = true;
        public string? CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; }
        public string? ModifiedBy { get; set; }
        public DateTime? ModifiedOn { get; set; }
        public IFormFile? Image { get; set; }
        public List<IFormFile>? Attachments { get; set; }

    }

    public class ShareBrochure
    {
        [Key]
        public int Id { get; set; }
        public int? BrochureId { get; set; }
        public string? From { get; set; }
        public string? To { get; set; }
        public string? Subject { get; set; }
        public string? Message { get; set; }
        public string? SharedBy { get; set; }
        public string? Status { get; set; }
        public string? CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; }
        public string? ModifiedBy { get; set; }
        public DateTime? ModifiedOn { get; set; }
    }

    public class ShareBrochureDTO
    {
        public int? BrochureId { get; set; }
        public string? From { get; set; }
        public string? To { get; set; }
        public string? Subject { get; set; }
        public string? Message { get; set; }
        public string? SharedBy { get; set; }
        public string? Status { get; set; }
        public string? CreatedBy { get; set; }
        public string? ModifiedBy { get; set; }
    }


}
