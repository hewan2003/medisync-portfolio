'use client';
import { API_BASE_URL } from "@/lib/api";

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import VideoCallWrapper from './components/VideoCall';

export default function VideoCallPage() {
  const [approved, setApproved] = useState(false);
  const router = useRouter();
  const params = useParams(); // ✅ useParams for dynamic routes
  const meetingUrl = params.channelName; // this matches [meetingUrl] in your folder

  useEffect(() => {
    if (!meetingUrl) return;

    const checkApproval = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/appointment/approve_user/${meetingUrl}`, {
          method: 'GET',
          credentials: 'include',
        });

        if (!res.ok) throw new Error('Approval check failed');

        const data = await res.json();
        if (data === true) {
          setApproved(true);
        } else {
          setApproved(false);
          alert("You are not allowed to join this meeting.");

          router.push('/dashboard');
        }
      } catch (err) {
        console.error(err);
        alert("You are not allowed to join this meeting.");

        router.push('/dashboard');
      }
    };

    checkApproval();
  }, [meetingUrl, router]);

  if (approved === null) return <p>Checking approval...</p>;

  return (
    <main className="flex w-full flex-col">
      <VideoCallWrapper />
    </main>
  );
}
