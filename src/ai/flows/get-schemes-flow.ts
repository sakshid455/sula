
'use server';

/**
 * @fileOverview A flow for fetching government and bank schemes.
 * 
 * - getSchemes - A function that fetches available schemes.
 * - GetSchemesInput - The input type for the getSchemes function.
 * - GetSchemesOutput - The return type for the getSchemes function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetSchemesInputSchema = z.object({
  // In the future, we can add filters like category, beneficiary, etc.
});
export type GetSchemesInput = z.infer<typeof GetSchemesInputSchema>;

const SchemeSchema = z.object({
    title: z.string(),
    categoryKey: z.string(),
    beneficiaryKey: z.string(),
    stateKey: z.string(),
    description: z.string(),
    benefits: z.string(),
    deadline: z.string(),
    documents: z.string(),
    applicationUrl: z.string(),
    image: z.string(),
    hint: z.string(),
});

const GetSchemesOutputSchema = z.object({
  schemes: z.array(SchemeSchema).describe('A list of available schemes.'),
});
export type GetSchemesOutput = z.infer<typeof GetSchemesOutputSchema>;


const getSchemesFromApi = ai.defineTool(
  {
    name: 'getSchemesFromApi',
    description: "Fetches available schemes from various sources.",
    inputSchema: GetSchemesInputSchema,
    outputSchema: GetSchemesOutputSchema,
  },
  async (input) => {
    // In a real application, this would fetch data from government portals and bank APIs.
    // For this example, we are returning a mock, static list.
    console.log(`Fetching schemes with input: ${JSON.stringify(input)}`);
    return {
      schemes: [
        { 
          title: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)', 
          categoryKey: 'schemeCategory_banking', 
          beneficiaryKey: 'schemeBeneficiary_allCitizens', 
          stateKey: 'location_national',
          description: 'National Mission for Financial Inclusion to ensure access to financial services, including a bank account, credit, insurance, and pension.',
          benefits: 'Zero balance bank account, RuPay debit card, and accident insurance cover of ₹2 lakh.',
          deadline: 'Ongoing',
          documents: 'Aadhaar Card, Passport-sized photographs.',
          applicationUrl: 'https://pmjdy.gov.in/scheme',
          image: 'https://bsmedia.business-standard.com/_media/bs/img/article/2024-08/27/full/1724783342-4231.jpg?im=FeatureCrop,size=(826,465)',
          hint: 'bank passbook',
        },
        { 
          title: 'Pradhan Mantri MUDRA Yojana (PMMY)', 
          categoryKey: 'schemeCategory_business', 
          beneficiaryKey: 'schemeBeneficiary_entrepreneurs', 
          stateKey: 'location_national',
          description: 'Provides loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises for income-generating activities.',
          benefits: 'Loans under three categories: Shishu (up to ₹50,000), Kishore (₹50,001 to ₹5 lakh), and Tarun (₹5 lakh to ₹10 lakh).',
          deadline: 'Ongoing',
          documents: 'Business plan, KYC documents, and application form from a lending institution.',
          applicationUrl: 'https://www.mudra.org.in/',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk68J-DmRWTJ20_SiVpZk7MdG2Xc-YmINgcA&s',
          hint: 'small shop',
        },
        { 
          title: 'Stand-Up India Scheme', 
          categoryKey: 'schemeCategory_business', 
          beneficiaryKey: 'schemeBeneficiary_scStWomen', 
          stateKey: 'location_national',
          description: 'Facilitates bank loans between ₹10 lakh and ₹1 Crore to at least one SC/ST borrower and one woman borrower per bank branch for setting up a greenfield enterprise.',
          benefits: 'Composite loan for setting up a new enterprise in manufacturing, services, or the trading sector.',
          deadline: 'Ongoing',
          documents: 'Caste/Tribe certificate (if applicable), Business plan, and bank application forms.',
          applicationUrl: 'https://www.standupmitra.in/',
          image: 'https://www.tnpscthervupettagam.com/assets/home/media/general/original_image/24-323.jpg',
          hint: 'woman entrepreneur',
        },
        { 
          title: 'Atal Pension Yojana (APY)', 
          categoryKey: 'schemeCategory_pension', 
          beneficiaryKey: 'schemeBeneficiary_unorganizedSector', 
          stateKey: 'location_national',
          description: 'A pension scheme mainly for the unorganized sector workers, providing a guaranteed minimum monthly pension of ₹1,000 to ₹5,000 after the age of 60.',
          benefits: 'Fixed monthly pension for the subscriber, and after their death, to the spouse.',
          deadline: 'Ongoing',
          documents: 'Aadhaar linked bank account.',
          applicationUrl: 'https://www.npscra.nsdl.co.in/atal-pension-yojana.php',
          image: 'https://gi-strapi.s3.ap-south-1.amazonaws.com/atal_pension_yojana_00ff28475b.png',
          hint: 'elderly couple',
        },
         { 
          title: 'SBI Recurring Deposit', 
          categoryKey: 'schemeCategory_savings', 
          beneficiaryKey: 'schemeBeneficiary_allCitizens', 
          stateKey: 'provider_sbi',
          description: 'A product to provide a person with an opportunity to build up capital through regular monthly deposits of fixed sum over a period of time.',
          benefits: 'Higher interest rates than savings accounts. Flexible tenure options.',
          deadline: 'Ongoing',
          documents: 'KYC documents for new customers.',
          applicationUrl: 'https://sbi.co.in/web/personal-banking/deposits/recurring-deposit',
          image: 'https://d28wu8o6itv89t.cloudfront.net/images/statebankofindiaRecurringDepos-1704870374643.jpeg',
          hint: 'recurring deposit',
        },
        { 
          title: 'HDFC Bank Senior Citizen FD', 
          categoryKey: 'schemeCategory_savings', 
          beneficiaryKey: 'schemeBeneficiary_seniors', 
          stateKey: 'provider_hdfc',
          description: 'Fixed Deposit scheme for senior citizens offering higher interest rates.',
          benefits: 'Preferential interest rates for individuals above 60 years of age.',
          deadline: 'Ongoing',
          documents: 'Age proof, KYC documents.',
          applicationUrl: 'https://www.hdfcbank.com/personal/save/deposits/fixed-deposit/senior-citizen-fixed-deposit',
          image: 'https://www.rightsofemployees.com/wp-content/uploads/2022/12/HDFC-Bank.png',
          hint: 'happy senior citizen',
        },
        { 
          title: 'National Scholarship Portal (NSP)', 
          categoryKey: 'schemeCategory_scholarship', 
          beneficiaryKey: 'schemeBeneficiary_students', 
          stateKey: 'location_national',
          description: 'A one-stop platform for students to apply for various scholarship schemes offered by different central and state government departments.',
          benefits: 'Varies by scheme, includes financial assistance for pre-matric, post-matric, and higher education.',
          deadline: 'Varies by scheme (typically between July-December)',
          documents: 'Educational certificates, Domicile certificate, Caste/income certificate as per scheme.',
          applicationUrl: 'https://scholarships.gov.in/',
          image: 'https://www.webexam.in/wp-content/uploads/2023/04/National-Scholarship-Portal-1024x576.jpg',
          hint: 'students studying',
        },
        { 
          title: 'PM-KISAN Scheme', 
          categoryKey: 'schemeCategory_subsidy', 
          beneficiaryKey: 'schemeBeneficiary_farmers', 
          stateKey: 'location_national',
          description: 'A central sector scheme with 100% funding from the Government of India to supplement the financial needs of all land-holding farmers.',
          benefits: '₹6,000 per year in three equal installments of ₹2,000 each.',
          deadline: 'Ongoing',
          documents: 'Land records, Aadhaar card, Bank account details.',
          applicationUrl: 'https://pmkisan.gov.in/',
          image: 'https://resize.indiatvnews.com/en/resize/newbucket/355_-/2025/06/farmer-1750852179.webp',
          hint: 'farmer in field',
        },
         { 
          title: 'Mukhyamantri Kanya Utthan Yojana', 
          categoryKey: 'schemeCategory_grant', 
          beneficiaryKey: 'schemeBeneficiary_girlChild', 
          stateKey: 'location_bihar',
          description: 'A scheme by the Bihar government to promote girls education and curb child marriage.',
          benefits: 'Financial assistance at various stages of a girl\'s life, from birth to graduation.',
          deadline: 'Varies',
          documents: 'Birth certificate, Domicile of Bihar, Educational documents.',
          applicationUrl: 'https://medhasoft.bih.nic.in/mkuymatric/',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKZ-n8Qv_KpDdjrv68-pwFUKLrJnGflTErOQ&s',
          hint: 'girl smiling',
        },
        { 
          title: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)', 
          categoryKey: 'schemeCategory_insurance', 
          beneficiaryKey: 'schemeBeneficiary_allCitizens', 
          stateKey: 'location_national',
          description: 'Accident Insurance Scheme with a cover of ₹2 lakh for accidental death and full disability and ₹1 lakh for partial disability.',
          benefits: 'Insurance cover at a premium of just ₹20 per year.',
          deadline: 'Ongoing (enrollment period usually May)',
          documents: 'Bank account with auto-debit facility.',
          applicationUrl: 'https://www.jansuraksha.gov.in/',
          image: 'https://blog.shoonya.com/wp-content/uploads/2024/06/Pradhan-Mantri-Suraksha-Bima-Yojana-Features-and-Benefits.jpg',
          hint: 'insurance document',
        },
        { 
          title: 'Sovereign Gold Bond Scheme', 
          categoryKey: 'schemeCategory_investment', 
          beneficiaryKey: 'schemeBeneficiary_allCitizens', 
          stateKey: 'location_national',
          description: 'Government securities denominated in grams of gold. They are substitutes for holding physical gold.',
          benefits: 'Earns interest of 2.50% per annum, no storage risk, and tax benefits on redemption.',
          deadline: 'Issued in tranches by RBI.',
          documents: 'PAN Card, KYC documents.',
          applicationUrl: 'https://www.rbi.org.in/Scripts/FAQView.aspx?Id=109',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScrcLx-95spL4EBU0u_eidF3hrdzkR2CJ_KQ&s',
          hint: 'gold coins',
        },
        { 
          title: 'Kalia Yojana', 
          categoryKey: 'schemeCategory_subsidy', 
          beneficiaryKey: 'schemeBeneficiary_farmers', 
          stateKey: 'location_odisha',
          description: 'Krushak Assistance for Livelihood and Income Augmentation scheme by the Government of Odisha.',
          benefits: 'Financial support to farmers and landless agricultural laborers.',
          deadline: 'Ongoing',
          documents: 'Aadhaar, Land records, Bank account details.',
          applicationUrl: 'https://kalia.odisha.gov.in/index.html',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-uGtoMNRKKyCWsDxtVWSnU_jQdFeAYOZ9uQ&s',
          hint: 'rice paddy',
        },
        {
          title: 'Ladli Behna Yojana',
          categoryKey: 'schemeCategory_grant',
          beneficiaryKey: 'schemeBeneficiary_women',
          stateKey: 'location_mp',
          description: 'A scheme by the Madhya Pradesh government to provide financial assistance to women.',
          benefits: '₹1,250 per month to eligible women.',
          deadline: 'Ongoing',
          documents: 'Aadhaar card, Domicile of MP, Bank account.',
          applicationUrl: 'https://ladli-behna-yojana.com/wp-content/uploads/2024/05/Ladli-Behna-Yojana-e-KYC.jpg.webp',
          image: 'https://ladli-behna-yojana.com/wp-content/uploads/2024/05/Ladli-Behna-Yojana-e-KYC.jpg.webp',
          hint: 'woman portrait',
        },
        {
          title: 'Sukanya Samriddhi Yojana',
          categoryKey: 'schemeCategory_savings',
          beneficiaryKey: 'schemeBeneficiary_girlChild',
          stateKey: 'location_national',
          description: 'A small deposit scheme for the girl child, as part of the "Beti Bachao, Beti Padhao" campaign.',
          benefits: 'High interest rate, tax benefits under Section 80C.',
          deadline: 'Ongoing',
          documents: 'Birth certificate of the girl child, Parent\'s KYC documents.',
          applicationUrl: 'https://www.indiapost.gov.in/Financial/Pages/Content/sukanya-samriddhi-yojana.aspx',
          image: 'https://www.indiablooms.com/finance_details/2024/1704204561_sukanya-samriddhi-yojana-details.jpg',
          hint: 'happy father daughter',
        },
        {
          title: 'PM SVANidhi Scheme',
          categoryKey: 'schemeCategory_business',
          beneficiaryKey: 'schemeBeneficiary_entrepreneurs',
          stateKey: 'location_national',
          description: 'A micro-credit facility that provides affordable loans to street vendors to resume their livelihoods that have been adversely affected due to the COVID-19 lockdown.',
          benefits: 'Working capital loan of up to ₹10,000, with subsequent loans of ₹20,000 and ₹50,000 with good repayment behavior.',
          deadline: 'Ongoing',
          documents: 'Vending certificate, KYC documents, bank account details.',
          applicationUrl: 'https://pmsvanidhi.mohua.gov.in/',
          image: 'https://msit.edu.in/images/slider/1684393694pmsvanidhi.jpg',
          hint: 'street vendor',
        },
      ],
    };
  }
);


const getSchemesFlow = ai.defineFlow(
    {
        name: 'getSchemesFlow',
        inputSchema: GetSchemesInputSchema,
        outputSchema: GetSchemesOutputSchema,
        tools: [getSchemesFromApi],
    },
    async (input) => {
        // In a more complex scenario, an LLM could decide which tools to call.
        // For direct data fetching, we call our tool explicitly.
        return await getSchemesFromApi(input);
    }
);


export async function getSchemes(input: GetSchemesInput): Promise<GetSchemesOutput> {
  return getSchemesFlow(input);
}
