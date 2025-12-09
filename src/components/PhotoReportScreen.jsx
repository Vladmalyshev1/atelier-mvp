// src/components/PhotoReportScreen.jsx
import { useState, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import LogoutButton from './LogoutButton';

export default function PhotoReportScreen() {
  const { orderId } = useParams();
  const [image, setImage] = useState(null);
  const [comment, setComment] = useState('');
  const videoRef = useRef(null);
  const mediaStream = useRef(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        mediaStream.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        alert('Камера не доступна');
      }
    };
    startCamera();
    return () => {
      if (mediaStream.current) {
        mediaStream.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg');
    setImage(dataUrl);
  };

  const handleSave = () => {
    if (!image) {
      alert('Сделайте фото');
      return;
    }
    const reports = JSON.parse(localStorage.getItem('photoReports') || '[]');
    reports.push({ orderId, image: image, comment, timestamp: new Date().toISOString() });
    localStorage.setItem('photoReports', JSON.stringify(reports));
    alert('Фотоотчёт сохранён!');
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '60%', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1>Фотоотчёт</h1>
          <LogoutButton />
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          {!image ? (
            <>
              <video ref={videoRef} autoPlay playsInline style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              <button onClick={takePhoto} style={{ width: '100%', padding: '12px', marginTop: '12px', background: '#6b46c1', color: 'white', border: 'none', borderRadius: '4px' }}>
                Сделать фото
              </button>
            </>
          ) : (
            <>
              <img src={image} alt="Фотоотчёт" style={{ width: '100%', maxHeight: '300px', objectFit: 'contain' }} />
              <button
                onClick={() => setImage(null)}
                style={{ width: '100%', padding: '8px', marginTop: '8px', background: '#ff9800', color: 'white', border: 'none', borderRadius: '4px' }}
              >
                Сфотографировать заново
              </button>
            </>
          )}
          <textarea
            placeholder="Комментарий"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={{ width: '100%', height: '80px', marginTop: '16px', padding: '8px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
          />
          <button onClick={handleSave} style={{ width: '100%', padding: '12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', marginTop: '12px' }}>
            Сохранить и синхронизировать
          </button>
        </div>
      </div>
    </div>
  );
}