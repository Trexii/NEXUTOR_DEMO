"""
Upload Scholarship Data to Firebase
Run this once to populate scholarship database
"""

from firebase_manager import firebase_manager
from datetime import datetime

SCHOLARSHIP_DATA = [
    {
        "id": "pre_matric_st",
        "name": "Pre-Matric Scholarship Scheme for ST Students",
        "category": ["ST"],
        "level": "Pre-Matric",
        "class_range": "5th to 10th",
        "income_limit": 500000,
        "state": "Goa",
        "objective": "Improve educational status and arrest drop-outs of ST students by providing financial assistance",
        "assistance": {
            "5-6": {"amount": 3575, "bonus": 900},
            "7-8": {"amount": 3575, "bonus": 1000},
            "9": {"amount": 1125, "bonus": 1100},
            "10": {"amount": 1125, "bonus": 1600}
        },
        "eligibility": [
            "Bonafide resident of Goa",
            "Regular student of an institution",
            "Annual family income ≤ ₹5,00,000",
            "Belong to Scheduled Tribes",
            "Not receiving other scholarships"
        ],
        "documents": [
            "Aadhar Card",
            "Previous year marksheet",
            "Income Certificate 2024-25",
            "Bank passbook (Aadhar seeded)",
            "Caste Certificate",
            "Passport photos"
        ]
    },
    {
        "id": "gagan_bharari_st",
        "name": "Gagan Bharari Shiksha Yojana for ST Students",
        "category": ["ST"],
        "level": "Post-Matric",
        "class_range": "11th onwards",
        "income_limit": 500000,
        "state": "Goa",
        "objective": "Additional financial assistance to ST students for food, travel, and disability expenses",
        "assistance": {
            "day_scholar": 900,
            "hosteller": 1800,
            "disability": 900
        },
        "eligibility": [
            "Must be eligible for Post Matric Scholarship",
            "Belong to ST community in Goa",
            "Annual family income ≤ ₹5,00,000",
            "Regular full-time student"
        ],
        "documents": [
            "Passport photo",
            "Marksheet of previous year",
            "Income Certificate",
            "ST Certificate",
            "Hostel fees receipt (if applicable)",
            "Bank passbook (Aadhar seeded)",
            "Aadhar Card",
            "Disability Certificate (for PwD)"
        ]
    },
    {
        "id": "merit_based_st",
        "name": "Merit Based Scholarship Scheme for ST Students",
        "category": ["ST"],
        "level": "SSC/HSSC",
        "class_range": "10th and 12th",
        "income_limit": 500000,
        "state": "Goa",
        "objective": "Motivate students through merit-based awards and provide financial incentives",
        "assistance": {
            "rank_holders": 20000,
            "50-59.99%": 6000,
            "60-69.99%": 9600,
            "70-74.99%": 12000,
            "75%+": 18000
        },
        "eligibility": [
            "ST students",
            "Annual family income < ₹5 lakh",
            "Secured requisite benchmark percentage"
        ],
        "documents": [
            "Caste Certificate",
            "Income Certificate",
            "Mark Sheet",
            "Fee receipt",
            "Bank passbook (Aadhar seeded)",
            "Aadhar Card"
        ]
    },
    {
        "id": "home_nursing_st",
        "name": "Home Nursing Scheme for ST Students",
        "category": ["ST"],
        "level": "Vocational",
        "class_range": "Certificate/Diploma/Degree",
        "income_limit": 600000,
        "state": "Goa",
        "objective": "Financial assistance for pursuing Home Nursing courses",
        "assistance": {
            "certificate_6mo": 7000,
            "diploma_1yr": 10000,
            "degree_3yr": 20000,
            "health_worker": 7000,
            "maintenance_day": 1000,
            "maintenance_hostel": 1600
        },
        "eligibility": [
            "ST community students",
            "Born in Goa, domiciled 15 years",
            "Annual income ≤ ₹6 lakhs",
            "Regular student",
            "Not availing other scholarships"
        ],
        "documents": [
            "Aadhar Card",
            "Previous marksheet",
            "Income Certificate",
            "Fee receipt",
            "Bank passbook",
            "Caste Certificate",
            "Passport photos"
        ]
    },
    {
        "id": "eklavya_prashikshan",
        "name": "Eklavya Prashikshan Yojana",
        "category": ["ST"],
        "level": "Coaching",
        "class_range": "10th, 11th, 12th",
        "income_limit": None,
        "state": "Goa",
        "objective": "Financial assistance for coaching classes for professional courses",
        "assistance": {
            "rural": 10000,
            "urban": 12000,
            "reimbursement": "75%"
        },
        "eligibility": [
            "ST students",
            "Regular full-time student in Goa",
            "Coaching fee reimbursed once per class"
        ],
        "documents": [
            "Passport photo",
            "ST Caste Certificate",
            "Birth Certificate",
            "Aadhar Card",
            "Bank mandate form",
            "Student identity card",
            "Fee receipt with structure"
        ]
    },
    {
        "id": "gagan_bharari_sc",
        "name": "Gagan Bharari Shiksha Yojana for SC Students",
        "category": ["SC"],
        "level": "Post-Matric",
        "class_range": "11th onwards",
        "income_limit": 250000,
        "state": "Goa",
        "objective": "Additional maintenance allowance for SC students",
        "assistance": {
            "day_scholar": 750,
            "hosteller": 1500,
            "disability": 750
        },
        "eligibility": [
            "SC students",
            "Eligible for Post Matric Scholarship",
            "Annual income ≤ ₹2.5 lakh"
        ],
        "documents": [
            "Aadhar Card",
            "Caste Certificate (3 years validity)",
            "Income Certificate (3 years validity)",
            "Marksheet",
            "Fee receipt",
            "Bank account",
            "Hostel certificate (if applicable)",
            "Passport photos"
        ]
    },
    {
        "id": "gagan_bharari_obc",
        "name": "Gagan Bharari Shiksha Yojana for OBC (Dhangar) Students",
        "category": ["OBC"],
        "level": "Post-Matric",
        "class_range": "11th onwards",
        "income_limit": 250000,
        "state": "Goa",
        "objective": "Additional financial assistance for Dhangar students",
        "assistance": {
            "day_scholar": 750,
            "hosteller": 1500,
            "disability": 750
        },
        "eligibility": [
            "Dhangar community students",
            "Eligible for Post Matric Scholarship"
        ],
        "documents": [
            "Aadhar Card",
            "Caste Certificate",
            "Income Certificate",
            "Marksheet",
            "Fee receipt",
            "Bank account",
            "Hostel certificate",
            "Passport photos"
        ]
    },
    {
        "id": "merit_based_sc",
        "name": "Merit Based Scholarship Scheme for SC Students",
        "category": ["SC"],
        "level": "SSC/HSSC",
        "class_range": "10th and 12th",
        "income_limit": 200000,
        "state": "Goa",
        "objective": "Merit-based awards for high performing SC students",
        "assistance": {
            "rank_holders": 20000,
            "50-59.99%": 5000,
            "60-69.99%": 8000,
            "70-74.99%": 10000,
            "75%+": 15000
        },
        "eligibility": [
            "SC students",
            "Annual family income < ₹2 lakhs",
            "Secured benchmark percentage"
        ],
        "documents": [
            "Aadhar Card",
            "Social status certificate",
            "Income Certificate",
            "Educational qualification certificate",
            "Residence Certificate",
            "Bank account",
            "Birth certificate",
            "Passport photo"
        ]
    },
    {
        "id": "home_nursing_general",
        "name": "Home Nursing Scholarship Scheme",
        "category": ["SC", "OBC", "Minority", "PwD"],
        "level": "Vocational",
        "class_range": "Certificate/Diploma/Degree",
        "income_limit": 150000,
        "state": "Goa",
        "objective": "Support for SC/OBC/Minority/Disabled students in nursing courses",
        "assistance": {
            "certificate": 3500,
            "diploma": 5000,
            "degree": 10000,
            "health_worker": 3500,
            "maintenance_sc_day": 500,
            "maintenance_others_day": 300,
            "maintenance_sc_hostel": 800,
            "maintenance_others_hostel": 600
        },
        "eligibility": [
            "Goan origin",
            "Annual income ≤ ₹1.5 lakh",
            "Regular student",
            "Not availing other scholarships"
        ],
        "documents": [
            "Aadhar Card",
            "Application form",
            "Passport photo",
            "Caste/Social status certificate",
            "Educational certificates",
            "Income Certificate",
            "Birth certificate",
            "15 years domicile certificate",
            "Fee receipt",
            "Bank passbook"
        ]
    },
    {
        "id": "kanya_dhan_sc",
        "name": "Kanya Dhan Scheme for SC Students",
        "category": ["SC"],
        "level": "HSSC",
        "class_range": "11th to 12th",
        "income_limit": None,
        "state": "Goa",
        "objective": "Promote education among SC girl children",
        "assistance": {
            "fixed_deposit": 25000
        },
        "eligibility": [
            "Girl child passed 10th",
            "Appearing in 11th standard",
            "Maximum 2 girls per family",
            "Amount released after passing 12th"
        ],
        "documents": [
            "Aadhar Card",
            "Caste Certificate",
            "Income Certificate",
            "Passport photos",
            "Ration card"
        ]
    },
    {
        "id": "pre_matric_sc_obc_5to8",
        "name": "Pre Matric Scholarship (Saral Vidya Sahay) for SC and OBC",
        "category": ["SC", "OBC"],
        "level": "Pre-Matric",
        "class_range": "5th to 8th",
        "income_limit": 120000,
        "state": "Goa",
        "objective": "Support SC/OBC parents for children's education",
        "assistance": {
            "stipend": 3575,
            "meritorious_5-6": 900,
            "meritorious_7-8": 1000
        },
        "eligibility": [
            "Full-time students class 5-8",
            "SC/OBC category",
            "Parent income ≤ ₹1.2 lakh/year"
        ],
        "documents": [
            "Aadhar Card",
            "Caste Certificate (SDM issued)",
            "Income Certificate",
            "Previous marksheet",
            "Bank passbook",
            "Passport photos"
        ]
    },
    {
        "id": "stipend_sc_obc_9to10",
        "name": "Stipend Scholarship Scheme for SC/OBC Students",
        "category": ["SC", "OBC"],
        "level": "Pre-Matric",
        "class_range": "9th to 10th",
        "income_limit": 250000,
        "state": "Goa",
        "objective": "Support for class 9-10 SC/OBC students",
        "assistance": {
            "day_scholar": 3500,
            "hosteller": 7000,
            "disability_extra": "10%"
        },
        "eligibility": [
            "Full-time students class 9-10",
            "SC/OBC category",
            "Parent income ≤ ₹2.5 lakh/year"
        ],
        "documents": [
            "Aadhar Card",
            "Caste Certificate",
            "Income Certificate",
            "Previous marksheet",
            "Bank passbook",
            "Passport photos"
        ]
    },
    {
        "id": "pre_matric_hazardous",
        "name": "Pre-Matric for Children of Hazardous Occupation Workers",
        "category": ["General"],
        "level": "Pre-Matric",
        "class_range": "1st to 10th",
        "income_limit": None,
        "state": "Goa",
        "objective": "Support children of manual scavengers and hazardous workers",
        "assistance": {
            "day_scholar": 3500,
            "hosteller": 8000,
            "disability_extra": "10%"
        },
        "eligibility": [
            "Children of manual scavengers/tanners/flayers/waste pickers",
            "No income ceiling",
            "Full-time students class 1-10"
        ],
        "documents": [
            "Aadhar Card",
            "Certificate from employer",
            "Bank passbook",
            "Mark list",
            "Passport photos"
        ]
    },
    {
        "id": "post_matric_sc_obc_ebc",
        "name": "Post Matric Scholarship for SC/OBC/General(EBC)",
        "category": ["SC", "OBC", "EBC"],
        "level": "Post-Matric",
        "class_range": "11th onwards",
        "income_limit": 250000,
        "state": "Goa",
        "objective": "Scholarship for SC/OBC/EBC students 11th standard onwards",
        "assistance": "Varies by course",
        "eligibility": [
            "SC/OBC/EBC students",
            "Annual family income ≤ ₹2.5 lakh",
            "11th standard onwards"
        ],
        "documents": [
            "Aadhar Card",
            "Caste Certificate (3 years validity)",
            "Income Certificate (3 years validity)",
            "Marksheet",
            "Fee receipt",
            "Bank account",
            "Hostel certificate (if applicable)",
            "Passport photos"
        ]
    },
    {
        "id": "meritorious_5to10",
        "name": "Incentive Scholarship to Meritorious Students (V-X)",
        "category": ["General", "SC", "ST", "OBC"],
        "level": "Pre-Matric",
        "class_range": "5th to 10th",
        "income_limit": None,
        "state": "Goa",
        "objective": "Identify hidden talent in vernacular medium govt/aided schools",
        "assistance": "Financial incentive for merit",
        "eligibility": [
            "Govt & aided schools only",
            "60%+ marks in Std IV first term (5% relaxation for reserved)",
            "Qualify state scholarship exam"
        ],
        "documents": [
            "Aadhar Card",
            "Caste Certificate",
            "Passing Certificate",
            "Bank passbook",
            "Passport photos"
        ]
    },
    {
        "id": "special_needs_education",
        "name": "Financial Assistance for Children with Special Needs",
        "category": ["PwD"],
        "level": "School",
        "class_range": "1st to 12th",
        "income_limit": None,
        "state": "Goa",
        "objective": "Support education of children with disabilities",
        "assistance": {
            "books_stationery": 1500,
            "travel_allowance": 550,
            "equipment_medical": 10000
        },
        "eligibility": [
            "Children with special needs (Std I-XII)",
            "Govt & aided schools in Goa",
            "Various disability categories"
        ],
        "documents": [
            "Aadhar Card",
            "Disability Certificate",
            "UDID Card",
            "Bank passbook",
            "Passport photo"
        ]
    },
    {
        "id": "rimc_sainik_school",
        "name": "RIMC/Sainik School Scholarship",
        "category": ["General"],
        "level": "Defence Training",
        "class_range": "8th to 12th",
        "income_limit": None,
        "state": "Goa",
        "objective": "Encourage Goan students to join defence services",
        "assistance": {
            "per_cadet": 50000
        },
        "eligibility": [
            "Goan students enrolled in RIMC/Sainik School",
            "10 cadets total (2 per class)",
            "Qualified in All India Entrance Exam"
        ],
        "documents": [
            "Bonafide Certificate from school",
            "Fee receipt from RIMC/Sainik School",
            "Affidavit on ₹20 stamp paper"
        ]
    },
    {
        "id": "iti_financial_assistance",
        "name": "Financial Assistance for ITI Trainees",
        "category": ["BPL", "SC", "ST", "PwD", "General"],
        "level": "Vocational",
        "class_range": "ITI Courses",
        "income_limit": 300000,
        "state": "Goa",
        "objective": "Financial assistance to eligible ITI trainees",
        "assistance": {
            "per_month": 600
        },
        "eligibility": [
            "BPL/SC/ST/PwD or income ≤ ₹3 lakh",
            "10 years Goa residence",
            "Regular trainee of Govt ITI"
        ],
        "documents": [
            "Residence proof",
            "Income/Caste/Disability Certificate",
            "ITI admission proof"
        ]
    },
    {
        "id": "iti_toolkit",
        "name": "Trainee Tool Kit Scheme for SC/ST",
        "category": ["SC", "ST"],
        "level": "Vocational",
        "class_range": "ITI Courses",
        "income_limit": None,
        "state": "Goa",
        "objective": "Provide tool kits to SC/ST ITI trainees",
        "assistance": {
            "toolkit_value": 2500
        },
        "eligibility": [
            "SC/ST trainees",
            "10 years Goa residence",
            "Regular Govt ITI trainee"
        ],
        "documents": [
            "Caste Certificate",
            "Residence proof",
            "ITI admission proof"
        ]
    },
    {
        "id": "free_laptops_sc_st",
        "name": "Free Laptops for Meritorious SC/ST Students",
        "category": ["SC", "ST"],
        "level": "SSC",
        "class_range": "10th",
        "income_limit": None,
        "state": "Goa",
        "objective": "Provide laptops to meritorious SC/ST students",
        "assistance": "Free laptop",
        "eligibility": [
            "SC/ST students",
            "Passed Class X Goa Board",
            "Minimum 70% aggregate"
        ],
        "documents": [
            "Caste Certificate",
            "Birth Certificate",
            "Marksheet",
            "Aadhar Card",
            "Apaar Card",
            "Consent form",
            "Parent ID proof"
        ]
    },
    {
        "id": "gedc_education_loan",
        "name": "GEDC Interest Free Education Loan",
        "category": ["General", "SC", "ST", "OBC"],
        "level": "Higher Education",
        "class_range": "Diploma/Degree/PG",
        "income_limit": 1200000,
        "state": "Goa",
        "objective": "Interest-free loans for higher/technical education",
        "assistance": {
            "india_max_per_year": 200000,
            "india_max_total": 1000000,
            "abroad_max_per_year": 800000,
            "abroad_max_total": 1600000
        },
        "eligibility": [
            "Below 30 years",
            "15 years Goa resident",
            "55%+ marks (50% for SC/ST/OBC)",
            "60%+ for abroad (55% for SC/ST/OBC)",
            "Income ≤ ₹12 lakh (India) or ₹20 lakh (abroad)"
        ],
        "documents": [
            "15 years residence certificate",
            "Aadhaar consent form",
            "Bank passbook (Aadhar seeded)",
            "Previous marksheets",
            "Income Tax returns/Certificate",
            "Fee receipt",
            "Admission proof",
            "Various other documents"
        ]
    },
    {
        "id": "pwd_scholarship_9th_onwards",
        "name": "Scholarship for Persons with Disabilities (9th+)",
        "category": ["PwD"],
        "level": "School & Higher",
        "class_range": "9th onwards",
        "income_limit": 120000,
        "state": "Goa",
        "objective": "Enable differently abled persons to earn a living",
        "assistance": {
            "9-12": 500,
            "graduation": 650,
            "post_grad": 900,
            "reader_allowance_9-12": 75,
            "reader_allowance_grad": 115,
            "reader_allowance_pg": 150,
            "hostel_9-12": 200,
            "hostel_grad": 270,
            "hostel_pg": 360
        },
        "eligibility": [
            "Goa resident by birth or 15 years domicile",
            "All disability categories",
            "45%+ marks at previous exam",
            "Income ≤ ₹1.2 lakh"
        ],
        "documents": [
            "Disability Certificate (40%+)",
            "UDID Card",
            "Residence Certificate (15 years)",
            "Aadhar Card",
            "Bank passbook",
            "Previous marksheet",
            "Income Certificate",
            "Passport photo"
        ]
    },
    {
        "id": "pwd_stipend_1to12",
        "name": "Stipend for PwD Students (1st to 12th)",
        "category": ["PwD"],
        "level": "School",
        "class_range": "1st to 12th",
        "income_limit": 150000,
        "state": "Goa",
        "objective": "Support physically disabled children's education",
        "assistance": {
            "1-4": 200,
            "5-8": 200,
            "9-12": 300
        },
        "eligibility": [
            "Bonafide Goa resident",
            "Regular student",
            "Income ≤ ₹1.5 lakh",
            "Not receiving other stipends",
            "Not in govt institution"
        ],
        "documents": [
            "Disability Certificate (40%+)",
            "UDID Card",
            "Aadhar Card",
            "Bank passbook",
            "Previous marksheet",
            "Income Certificate",
            "Passport photo"
        ]
    }
]

def upload_scholarships():
    """Upload all scholarships to Firebase"""
    try:
        print("🚀 Starting scholarship upload to Firebase...")
        
        # Reference to scholarships collection
        scholarships_ref = firebase_manager.db.collection('scholarships')
        
        # Upload each scholarship
        for scholarship in SCHOLARSHIP_DATA:
            doc_ref = scholarships_ref.document(scholarship['id'])
            
            scholarship['created_at'] = datetime.now()
            scholarship['updated_at'] = datetime.now()
            scholarship['active'] = True
            
            doc_ref.set(scholarship)
            print(f"✅ Uploaded: {scholarship['name']}")
        
        print(f"\n🎉 Successfully uploaded {len(SCHOLARSHIP_DATA)} scholarships!")
        print("\n📊 Summary:")
        
        # Count by category
        categories = {}
        for sch in SCHOLARSHIP_DATA:
            for cat in sch['category']:
                categories[cat] = categories.get(cat, 0) + 1
        
        for cat, count in categories.items():
            print(f"   {cat}: {count} scholarships")
        
    except Exception as e:
        print(f"❌ Error uploading scholarships: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    upload_scholarships()
