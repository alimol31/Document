// Files data with unique content for each file
const filesData = [
  {
    id: 1,
    title: "games",
    type: "report",
    icon: "📊",
    color: "#3498db",
    description: "Detailed sales performance report for October 2023",
    date: "2023-10-31",
    size: "2.3 MB",
    content: {
      title: "Monthly Sales Report - October 2023",
      sections: [
        {
          title: "Executive Summary",
          content: `Total Sales: $2,750,000
Monthly Growth: 18%
Number of Transactions: 1,250
Average Transaction Value: $2,200`
        },
        {
          title: "Performance Analysis",
          content: `1. Sales by Region:
   - Riyadh: $850,000
   - Jeddah: $720,000
   - Dammam: $680,000
   - Others: $500,000

2. Top Selling Products:
   - Product A: 450 units
   - Product B: 320 units
   - Product C: 280 units`
        },
        {
          title: "Recommendations",
          content: `• Increase focus on Riyadh region
• Develop best-selling product further
• Offer seasonal promotions
• Improve customer service quality
• the best car is "nissan" you now hhhh
• And they call her "nissangtr35" a beautiful name 
• And in my imagination, I think the production line will not end, at least not until "200030" your later
`
        }
      ],
      footer: "This report was prepared by the Sales Department\nCreation Date: October 31, 2023"
    }
  },
  {
    id: 2,
    title: "Standard Employment Contract",
    type: "contract",
    icon: "📝",
    color: "#2ecc71",
    description: "Unified contract template for new employees",
    date: "2023-11-01",
    size: "1.8 MB",
    content: {
      title: "Standard Employment Contract",
      sections: [
        {
          title: "Parties Information",
          content: `Clause 1: Definitions
1. Employer: Advanced Technology Company
2. Employee: [Employee Name]
3. Job Title: [Position]
4. Monthly Salary: [Amount] SAR`
        },
        {
          title: "Contract Duration",
          content: `This contract begins on [Start Date] for a period of one year, renewable.
Probation Period: Three months, extendable for an additional three months.`
        },
        {
          title: "Duties and Rights",
          content: `1. The employee must perform duties accurately and honestly.
2. The employee is entitled to 30 days of paid annual leave.
3. The employee is entitled to transportation allowance per company policy.
4. The company must provide a safe and suitable work environment.`
        },
        {
          title: "General Terms",
          content: `1. Each party retains a copy of this contract.
2. Any modifications must be in writing and signed by both parties.
3. In case of dispute, arbitration in Riyadh city shall be sought.`
        }
      ],
      footer: "This contract complies with Saudi Labor Regulations\nSignatures:\n\n............................\nEmployer\n\n............................\nEmployee"
    }
  },
  {
    id: 3,
    title: "Service Invoice #4587",
    type: "invoice",
    icon: "🧾",
    color: "#e74c3c",
    description: "November services invoice for clients",
    date: "2023-11-05",
    size: "1.5 MB",
    content: {
      title: "Service Invoice #4587",
      sections: [
        {
          title: "Invoice Information",
          content: `Invoice Number: INV-2023-4587
Invoice Date: November 5, 2023
Due Date: December 5, 2023
Client: Success Trading Company`
        },
        {
          title: "Service Details",
          content: `Description                     Quantity   Price   Total
-------------------------------------------------------
Website Development            1        15,000   15,000 SAR
Professional Logo Design       1        3,000    3,000 SAR
Annual Hosting                 1        2,400    2,400 SAR
Technical Support (1 month)    1        1,500    1,500 SAR
-------------------------------------------------------
Subtotal:                               21,900 SAR
Tax (15%):                              3,285 SAR
Total Amount:                           25,185 SAR`
        },
        {
          title: "Payment Methods",
          content: `• Bank Transfer
• Credit Card
• Mada
• Apple Pay`
        }
      ],
      footer: "Thank you for your business\nFor inquiries: info@company.com - 920000000"
    }
  },
  {
    id: 4,
    title: "Annual Performance Report",
    type: "report",
    icon: "📈",
    color: "#f39c12",
    description: "Comprehensive analysis of company performance in 2023",
    date: "2023-12-15",
    size: "4.2 MB",
    content: {
      title: "Annual Performance Report 2023",
      sections: [
        {
          title: "Financial Performance",
          content: `Annual Revenue: $45,000,000
Net Profit: $12,500,000
Profit Margin: 27.7%
Annual Growth: 32%`
        },
        {
          title: "Human Resources",
          content: `Total Employees: 150
Employee Retention Rate: 92%
New Hires: 45 employees
Employee Satisfaction: 4.3/5`
        },
        {
          title: "Key Achievements",
          content: `• Launched 5 new products
• Entered 2 new international markets
• Obtained global quality certification
• Increased market share by 15%
• Launched employee training program`
        },
        {
          title: "Next Year Goals",
          content: `• Achieve revenue of $60 million
• Hire 30 new employees
• Launch 3 innovative products
• Expand to 2 additional markets
• Improve customer satisfaction to 95%`
        }
      ],
      footer: "Prepared by Strategic Planning Department\nWishing you a successful 2024"
    }
  },
  {
    id: 5,
    title: "System User Guide",
    type: "other",
    icon: "📖",
    color: "#9b59b6",
    description: "Comprehensive guide for using the new management system",
    date: "2023-10-20",
    size: "3.1 MB",
    content: {
      title: "Management System User Guide",
      sections: [
        {
          title: "Introduction",
          content: `Welcome to the Integrated Management System. This system is designed to help you manage your business efficiently and easily.

Key Features:
• Sales and Purchases Management
• Inventory Tracking
• Human Resources Management
• Reports and Analytics`
        },
        {
          title: "Getting Started",
          content: `1. Login:
   - Go to www.system.com
   - Use your username and password

2. Dashboard:
   - Quick statistics overview
   - Quick access to main modules
   - Notifications and urgent tasks`
        },
        {
          title: "Sales Management",
          content: `Creating a new invoice:
1. Go to Sales section
2. Click "New Invoice"
3. Enter customer details
4. Add products or services
5. Save and send the invoice

Tracking Sales:
• View invoices list
• Track unpaid invoices
• Generate sales reports`
        },
        {
          title: "Technical Support",
          content: `If you encounter any issues:
1. Check the FAQ section
2. Contact technical support at 920001234
3. Send email to support@system.com
4. Use the ticket system in the application`
        }
      ],
      footer: "Updated on October 20, 2023\nFor improvement suggestions: feedback@system.com"
    }
  },
  {
    id: 6,
    title: "Company Formation Contract",
    type: "contract",
    icon: "🏢",
    color: "#1abc9c",
    description: "Limited liability company formation agreement template",
    date: "2023-11-10",
    size: "2.7 MB",
    content: {
      title: "Limited Liability Company Formation Agreement",
      sections: [
        {
          title: "Contract Parties",
          content: `Clause 1: The following parties establish:
1. Mr. [First Partner Name]
   ID Number: [Number]
   Share Percentage: 60%

2. Mr. [Second Partner Name]
   ID Number: [Number]
   Share Percentage: 40%`
        },
        {
          title: "Company Activities",
          content: `The company operates in the following fields:
• Wholesale and retail trade
• Technical services provision
• Real estate investment
• Any other licensed activity`
        },
        {
          title: "Capital",
          content: `Company Capital: 1,000,000 SAR
Divided into 1000 shares with nominal value of 1000 SAR per share

Share Distribution:
• First Partner: 600 shares
• Second Partner: 400 shares`
        },
        {
          title: "Management",
          content: `• The company is managed by a delegated manager from partners
• Delegation period: 3 years renewable
• An independent auditor is appointed
• General assembly meets at least once annually`
        }
      ],
      footer: "This contract complies with Saudi Companies Law\nThe company is registered with the Ministry of Commerce and Investment"
    }
  }
];

// Additional content for files
const additionalContent = {
  notes: `Important Notes:
• All documents above are prepared as customizable templates
• Please consult legal advisor before using contracts
• Any template can be customized according to specific needs
• Templates are periodically updated to keep up with new regulations`,
  
  watermark: "Official Document - Not for circulation without authorization"
};