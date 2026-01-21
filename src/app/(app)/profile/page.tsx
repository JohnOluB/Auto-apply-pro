import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import ProfileForm from '@/components/profile/profile-form';
import { mockUserProfile } from '@/lib/data';

export const metadata: Metadata = {
    title: 'Profile | AutoApplyPro',
};

export default function ProfilePage() {
    const userProfile = mockUserProfile; // In a real app, fetch this for the current user
    
    return (
        <>
            <Header title="My Profile" />
            <main className="flex-1 p-4 md:p-8 bg-background">
                <ProfileForm userProfile={userProfile} />
            </main>
        </>
    );
}
