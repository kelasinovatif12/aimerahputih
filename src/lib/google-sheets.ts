import { JWT } from 'google-auth-library';
import { google } from 'googleapis';

// Konfigurasi credentials
const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
const GOOGLE_CLIENT_EMAIL = process.env.GOOGLE_CLIENT_EMAIL;
const GOOGLE_SHEET_ID = process.env.GOOGLE_SHEET_ID;

if (!GOOGLE_PRIVATE_KEY || !GOOGLE_CLIENT_EMAIL || !GOOGLE_SHEET_ID) {
    throw new Error('Google Sheets credentials tidak lengkap');
}

// Inisialisasi auth client
const auth = new JWT({
    email: GOOGLE_CLIENT_EMAIL,
    key: GOOGLE_PRIVATE_KEY,
    scopes: SCOPES,
});

const sheets = google.sheets({ version: 'v4', auth });

export interface ApplicationData {
    fullName: string;
    email: string;
    phone: string;
    linkedinUrl?: string;
    githubUrl?: string;
    motivation: string;
    submittedAt: string;
}

export async function appendToGoogleSheet(data: ApplicationData) {
    try {
        const values = [
            [
                data.fullName,
                data.email,
                data.phone,
                data.linkedinUrl || '',
                data.githubUrl || '',
                data.motivation,
                data.submittedAt,
            ],
        ];

        const response = await sheets.spreadsheets.values.append({
            spreadsheetId: GOOGLE_SHEET_ID,
            range: 'Pendaftaran!A:G', // Sesuaikan dengan nama sheet dan range
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values,
            },
        });

        return response.data;
    } catch (error) {
        console.error('Error appending to Google Sheet:', error);
        throw new Error('Gagal menyimpan data ke Google Sheet');
    }
} 