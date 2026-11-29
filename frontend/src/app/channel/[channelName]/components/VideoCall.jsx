'use client';
import { API_BASE_URL } from "@/lib/api";

import { useParams, useRouter } from 'next/navigation'; // Add useRouter
import { useState, useEffect, useMemo } from 'react'; // Add useMemo
import { Mic, MicOff, Video, VideoOff, Phone } from 'lucide-react';
import AgoraRTC, {
  AgoraRTCProvider,
  LocalVideoTrack,
  RemoteUser,
  useJoin,
  useLocalCameraTrack,
  useLocalMicrophoneTrack,
  usePublish,
  useRTCClient,
  useRemoteUsers,
  useRemoteAudioTracks,
} from 'agora-rtc-react';

import Button from './button';

const APP_ID = process.env.NEXT_PUBLIC_AGORA_APP_ID;

function VideoCallWrapper({ appointmentId, patientId, doctorId, channelName }) {
  const client = useRTCClient(
    AgoraRTC.createClient({ codec: 'vp8', mode: 'rtc' })
  );

  return (
    <AgoraRTCProvider client={client}>
      <VideoCall
        appointmentId={appointmentId}
        patientId={patientId}
        doctorId={doctorId}
        channelName={channelName}
      />
    </AgoraRTCProvider>
  );
}

function VideoCall({ appointmentId, patientId, doctorId, channelName }) { // Accept props
  const params = useParams();
  const router = useRouter(); // Add router
  const meetingName = channelName || params.channelName;
  
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [primaryUser, setPrimaryUser] = useState('remote');
  const [callStart, setCallStart] = useState(null);

  const { localMicrophoneTrack } = useLocalMicrophoneTrack();
  const { localCameraTrack } = useLocalCameraTrack();
  const remoteUsers = useRemoteUsers();
  
  // Debug and safety check for remoteUsers
  const safeRemoteUsers = useMemo(() => {
    console.log('Raw remoteUsers:', remoteUsers, typeof remoteUsers);
    
    if (Array.isArray(remoteUsers)) {
      return remoteUsers;
    }
    
    // If it's not an array, return empty array
    console.warn('remoteUsers is not an array, got:', remoteUsers);
    return [];
  }, [remoteUsers]);

  const { audioTracks } = useRemoteAudioTracks(safeRemoteUsers);

  // Safety check before publishing
  usePublish([localMicrophoneTrack, localCameraTrack].filter(Boolean));

  // Join the channel
  useJoin({
    appid: APP_ID,
    channel: meetingName,
    token: null,
  });

  // Start call timer
  useEffect(() => {
    setCallStart(new Date());
  }, []);

  // Play remote audio with safety check
  useEffect(() => {
    console.log('Audio tracks:', audioTracks, typeof audioTracks);
    
    if (Array.isArray(audioTracks) && audioTracks.length > 0) {
      audioTracks.forEach((track) => {
        try {
          track.play();
        } catch (error) {
          console.error('Error playing audio track:', error);
        }
      });
    }
  }, [audioTracks]);

  // Mute/unmute local mic
  useEffect(() => {
    if (localMicrophoneTrack) localMicrophoneTrack.setEnabled(!isMuted);
  }, [isMuted, localMicrophoneTrack]);

  // Toggle camera
  useEffect(() => {
    if (localCameraTrack) localCameraTrack.setEnabled(isCameraOn);
  }, [isCameraOn, localCameraTrack]);

  const toggleMute = () => setIsMuted(!isMuted);
  const toggleCamera = () => setIsCameraOn(!isCameraOn);

  // Save call history and redirect
  const endCall = async () => {
    if (callStart) {
      const durationSeconds = Math.floor((new Date().getTime() - callStart.getTime()) / 1000);

     try {
        await fetch(`${API_BASE_URL}/call-history/${appointmentId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            appointment_id: appointmentId,
            patient_id: patientId,
            doctor_id: doctorId,
            duration_seconds: durationSeconds,
          }),
        });
      } catch (err) {
        console.error('Failed to save call history:', err);
      }
    }

    // Redirect after call ends
    router.push('/dashboard');
  };

  // Safety check for remote users - use safeRemoteUsers instead
  const remoteUser = safeRemoteUsers.length > 0 ? safeRemoteUsers[0] : null;

  console.log('Remote user for rendering:', remoteUser);

  return (
    <div className="relative h-screen w-full bg-black flex flex-col">
      {/* Branding */}
      <div
        className="absolute top-6 left-12 z-30 text-4xl font-extrabold"
        style={{ color: "#1428a0" }}
      >
        MediSync
      </div>

      {/* Video Area */}
      <div className="flex-1 relative">
        <div className="absolute inset-0 z-10">
          {primaryUser === 'local' && localCameraTrack && (
            <LocalVideoTrack track={localCameraTrack} play className="w-full h-full object-cover" />
          )}
          {primaryUser === 'remote' && remoteUser && (
            <RemoteUser user={remoteUser} className="w-full h-full object-cover" />
          )}
          {!remoteUser && primaryUser === 'remote' && (
            <div className="w-full h-full flex items-center justify-center text-white text-lg">
              Waiting for other user to join...
            </div>
          )}
        </div>

        {/* PIP Box */}
        <div
          onClick={() => setPrimaryUser((prev) => (prev === 'local' ? 'remote' : 'local'))}
          className="absolute bottom-6 right-6 w-48 h-36 bg-gray-800 rounded overflow-hidden shadow-lg border-2 border-white/30 z-20 cursor-pointer"
        >
          {primaryUser === 'remote' && localCameraTrack ? (
            isCameraOn ? (
              <LocalVideoTrack track={localCameraTrack} play className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center justify-center text-white/70 h-full text-sm gap-1">
                <span className="text-2xl">👤</span>
                <span>Local User</span>
              </div>
            )
          ) : primaryUser === 'local' && remoteUser ? (
            <RemoteUser user={remoteUser} className="w-full h-full object-cover" />
          ) : (
            <div className="flex flex-col items-center justify-center text-white/70 h-full text-sm gap-1">
              <span className="text-2xl">👤</span>
              <span>Waiting to join...</span>
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="backdrop-blur-sm border-t border-white/10 p-6" style={{ background: "#1428a0" }}>
        <div className="flex items-center justify-center space-x-4">
          <Button
            onClick={toggleMute}
            style={{ backgroundColor: isMuted ? '#ff4500' : undefined }}
            className={`${isMuted ? '' : 'bg-gray-600 hover:bg-gray-500'} px-6 py-3 rounded-full flex items-center space-x-2 text-white`}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
          </Button>

          <Button
            onClick={toggleCamera}
            style={{ backgroundColor: !isCameraOn ? '#ff4500' : undefined }}
            className={`${!isCameraOn ? '' : 'bg-gray-600 hover:bg-gray-500'} px-6 py-3 rounded-full flex items-center space-x-2 text-white`}
          >
            {isCameraOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
            <span>{isCameraOn ? 'Camera On' : 'Camera Off'}</span>
          </Button>

          <Button
            onClick={endCall}
            style={{ backgroundColor: '#ff4500' }}
            className="px-6 py-3 rounded-full flex items-center space-x-2 text-white hover:brightness-90"
          >
            <Phone className="w-6 h-6 rotate-[135deg]" />
            <span>End Call</span>
          </Button>
        </div>

        {/* Call Timer (static placeholder for now) */}
        <div className="text-center mt-4 text-white/70 text-sm">00:00:00</div>
      </div>
    </div>
  );
}

export default VideoCallWrapper;
