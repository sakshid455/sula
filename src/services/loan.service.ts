
'use server';

/**
 * @fileOverview A service for managing loan data, simulating interactions with a Firestore database.
 * 
 * - LoanOption - The type definition for a loan option.
 * - getLoanOptionsFromDb - A function that simulates fetching loan options from a database.
 */

// In a real application, you would import the firestore instance here:
// import { collection, getDocs } from 'firebase/firestore'; 
// import { db } from '@/lib/firebase'; // Assuming you set up a 'db' export

export interface LoanOption {
    titleKey: string;
    providerKey: string;
    interestRate: string;
    maxAmount: string;
    tenure: string;
    eligibility: string;
    documents: string;
    applicationUrl: string;
    image: string;
    hint: string;
    locationKey: string;
}

/**
 * Simulates fetching the list of all available loan options from a Firestore database.
 * In a real implementation, this function would query the 'loans' collection.
 */
export async function getLoanOptionsFromDb(): Promise<LoanOption[]> {
    //
    // REAL IMPLEMENTATION EXAMPLE:
    //
    // const loansCollection = collection(db, 'loans');
    // const loanSnapshot = await getDocs(loansCollection);
    // const loanList = loanSnapshot.docs.map(doc => doc.data() as LoanOption);
    // return loanList;
    //

    // For now, we return the same mock data as before.
    console.log('Simulating fetch from Firestore: getLoanOptionsFromDb');
    return [
         {
            titleKey: 'loanType_home',
            providerKey: 'provider_sbi',
            interestRate: '8.5% - 9.85%',
            maxAmount: 'Up to 10 Crore',
            tenure: 'Up to 30 years',
            eligibility: 'Based on income, credit score, and property value. Salaried and self-employed eligible.',
            documents: 'Income proof, Property documents, Credit report, KYC documents.',
            applicationUrl: 'https://homeloans.sbi/apply-now',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1XTVhZaUt0FoXRvSkcsSNow-9yRXzNFot6w&s',
            hint: 'modern house',
            locationKey: 'location_national'
        },
        {
            titleKey: 'loanType_personal',
            providerKey: 'provider_hdfc',
            interestRate: '10.5% - 21.0%',
            maxAmount: 'Up to 40 Lakh',
            tenure: '1 - 5 years',
            eligibility: 'Based on income and credit score. Salaried individuals preferred.',
            documents: 'ID proof, Address proof, Bank statements, Salary slips.',
            applicationUrl: 'https://www.hdfcbank.com/personal/borrow/popular-loans/personal-loan',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkaGWEeYZ8ru4T9EQRBUHGRtSSe_iTIq0-dw&s',
            hint: 'personal finance',
            locationKey: 'location_national'
        },
        {
            titleKey: 'loanType_vehicle',
            providerKey: 'provider_icici',
            interestRate: '9.0% - 12.75%',
            maxAmount: 'Up to 100% of ex-showroom price',
            tenure: '1 - 7 years',
            eligibility: 'Based on income and credit score.',
            documents: 'Proforma invoice, Income proof, ID and address proof.',
            applicationUrl: 'https://www.icicibank.com/personal-banking/loans/car-loan',
            image: 'https://www.maheshbankpune.in/src/assets/images/Vechicle%20Loan%202.jpg',
            hint: 'new car',
            locationKey: 'location_national'
        },
        {
            titleKey: 'loanType_education',
            providerKey: 'provider_pnb',
            interestRate: '8.2% - 11.25%',
            maxAmount: 'Up to 1.5 Crore',
            tenure: 'Up to 15 years',
            eligibility: 'Based on academic record and co-applicant\'s income.',
            documents: 'Admission letter, Fee structure, Co-applicant income proof.',
            applicationUrl: 'https://www.pnbindia.in/education-loan.html',
            image: 'https://www.axisbank.com/images/default-source/progress-with-us_new/repaying-your-education-loan.jpg',
            hint: 'student graduation',
            locationKey: 'location_national'
        },
         {
            titleKey: 'loanType_business',
            providerKey: 'provider_axis',
            interestRate: '11.0% - 22.0%',
            maxAmount: 'Up to 50 Lakh',
            tenure: '1 - 5 years',
            eligibility: 'Based on business plan and financial history. Minimum 3 years in operation.',
            documents: 'Business registration, Financial statements, Tax returns, KYC of promoters.',
            applicationUrl: 'https://www.axisbank.com/business-banking/loans/business-loan/features-benefits',
            image: 'https://techstory.in/wp-content/uploads/2023/03/How-to-Get-a-Business-Loan-in-India.png',
            hint: 'small business',
            locationKey: 'location_national'
        },
        {
            titleKey: 'loanType_gold',
            providerKey: 'provider_bob',
            interestRate: '7.8% - 9.5%',
            maxAmount: 'Up to 50 Lakh',
            tenure: 'Up to 3 years',
            eligibility: 'Minimal documentation, based on gold value. Must be over 18.',
            documents: 'ID proof, Address proof, Gold items.',
            applicationUrl: 'https://www.bankofbaroda.in/personal-banking/loans/gold-loan',
            image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgo2K3-ZNr3d6yKWQwWdLD0pwhvTdKj-CWZ-J2pf9TSW9YTGP-mXz2NsOHnSpbdfz-lSDWmzfYojvBByBZe6EELo1qi5abv3Xh6E1hnjUoQzn0Pr4lU56hlkCJTZUu6XI_bVe0o4lAKb3VNOkZvSQXwz10u5YhSEB4Mip4lHzAO3RJBu8HytSPMzYX5vb4/s1200/GOLD%20LOAN.webp',
            hint: 'gold bars',
            locationKey: 'location_national'
        },
        {
            titleKey: 'loanType_home',
            providerKey: 'provider_canara',
            interestRate: '8.4% - 10.35%',
            maxAmount: 'Need-based',
            tenure: 'Up to 30 years',
            eligibility: 'Resident Indian, good credit score, stable income source.',
            documents: 'Application form, KYC, Income proof, Property documents.',
            applicationUrl: 'https://canarabank.com/loans/retail-loans/housing-loan',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1XTVhZaUt0FoXRvSkcsSNow-9yRXzNFot6w&s',
            hint: 'family home',
            locationKey: 'location_national'
        },
        {
            titleKey: 'loanType_personal',
            providerKey: 'provider_kotak',
            interestRate: '10.99% onwards',
            maxAmount: 'Up to 25 Lakh',
            tenure: '1 - 5 years',
            eligibility: 'Salaried individuals with a minimum monthly income.',
            documents: 'KYC documents, Salary slips for last 3 months, Bank statement.',
            applicationUrl: 'https://www.kotak.com/en/personal-banking/loans/personal-loan.html',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkaGWEeYZ8ru4T9EQRBUHGRtSSe_iTIq0-dw&s',
            hint: 'personal finance',
            locationKey: 'location_national'
        },
        {
            titleKey: 'loanType_agriculture',
            providerKey: 'provider_sbi',
            interestRate: '7.0% onwards (with interest subvention)',
            maxAmount: 'Up to 3 Lakh (KCC)',
            tenure: 'Up to 5 years (for term loans)',
            eligibility: 'Farmers, individuals engaged in allied agricultural activities.',
            documents: 'Land records, KYC documents, Proof of farming.',
            applicationUrl: 'https://sbi.co.in/web/agri-rural/agriculture-banking/crop-finance',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_ne8Yjhodnitz5DzXmbIvGoSi4VBVQ0Ntsg&s',
            hint: 'tractor field',
            locationKey: 'location_national'
        },
        {
            titleKey: 'loanType_loanAgainstProperty',
            providerKey: 'provider_icici',
            interestRate: '9.75% onwards',
            maxAmount: 'Up to 5 Crore',
            tenure: 'Up to 15 years',
            eligibility: 'Salaried or self-employed individuals owning a property.',
            documents: 'Property documents, Income proof, KYC documents.',
            applicationUrl: 'https://www.icicibank.com/personal-banking/loans/loan-against-property',
            image: 'https://homefirstindia.com/app/uploads/2022/12/Loan-Against-Property.png',
            hint: 'house keys',
            locationKey: 'location_national'
        },
        {
            titleKey: 'loanType_microfinance',
            providerKey: 'provider_bandhan',
            interestRate: '18.95% onwards',
            maxAmount: 'Typically up to 1.25 Lakh',
            tenure: '1 - 2 years',
            eligibility: 'Individuals from low-income households, often in a Joint Liability Group.',
            documents: 'Aadhaar card, Voter ID, Bank account details.',
            applicationUrl: 'https://www.bandhanbank.com/micro-banking-loan',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA3scELFi13XfshWI7NAtC_L3ABUma6fJJig&s',
            hint: 'rural women',
            locationKey: 'location_national'
        },
        {
            titleKey: 'loanType_consumerDurables',
            providerKey: 'provider_bajaj',
            interestRate: '0% (No Cost EMI on many products)',
            maxAmount: 'Up to 5 Lakh',
            tenure: '3 - 24 months',
            eligibility: 'Varies by product, generally requires a good credit history.',
            documents: 'KYC, Bank details, PAN card.',
            applicationUrl: 'https://www.bajajfinserv.in/insta-emi-card',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzG84ScMrmo1kpaJ6U-zmS7cq6TkX3yf5Nzg&s',
            hint: 'electronics appliances',
            locationKey: 'location_national'
        }
    ];
}
