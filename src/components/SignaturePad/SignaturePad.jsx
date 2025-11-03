import { useRef, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { Button, Modal } from '../common';

export const SignaturePad = ({ isOpen, onClose, onSave }) => {
  const sigCanvas = useRef(null);
  const [signatureMode, setSignatureMode] = useState('draw');
  const [typedSignature, setTypedSignature] = useState('');
  const [selectedFont, setSelectedFont] = useState('cursive');

  const clear = () => {
    if (sigCanvas.current) {
      sigCanvas.current.clear();
    }
  };

  const save = () => {
    let signatureData;
    
    if (signatureMode === 'draw' && sigCanvas.current) {
      signatureData = sigCanvas.current.toDataURL();
    } else if (signatureMode === 'type') {
      const canvas = document.createElement('canvas');
      canvas.width = 400;
      canvas.height = 150;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'black';
      ctx.font = `48px ${selectedFont}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(typedSignature, canvas.width / 2, canvas.height / 2);
      signatureData = canvas.toDataURL();
    }
    
    if (onSave) {
      onSave(signatureData);
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Digital Signature" size="lg">
      <div className="space-y-4">
        <div className="flex gap-2 mb-4">
          <Button
            variant={signatureMode === 'draw' ? 'primary' : 'secondary'}
            onClick={() => setSignatureMode('draw')}
            size="sm"
          >
            Draw
          </Button>
          <Button
            variant={signatureMode === 'type' ? 'primary' : 'secondary'}
            onClick={() => setSignatureMode('type')}
            size="sm"
          >
            Type
          </Button>
          <Button
            variant={signatureMode === 'upload' ? 'primary' : 'secondary'}
            onClick={() => setSignatureMode('upload')}
            size="sm"
          >
            Upload
          </Button>
        </div>

        {signatureMode === 'draw' && (
          <div className="border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
            <SignatureCanvas
              ref={sigCanvas}
              canvasProps={{
                className: 'w-full h-64 bg-white',
              }}
            />
          </div>
        )}

        {signatureMode === 'type' && (
          <div className="space-y-4">
            <input
              type="text"
              value={typedSignature}
              onChange={(e) => setTypedSignature(e.target.value)}
              placeholder="Type your name"
              className="input-field text-center text-2xl"
            />
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => setSelectedFont('cursive')}
                className={`px-4 py-2 rounded ${selectedFont === 'cursive' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                style={{ fontFamily: 'cursive', fontSize: '18px' }}
              >
                Cursive
              </button>
              <button
                onClick={() => setSelectedFont('serif')}
                className={`px-4 py-2 rounded ${selectedFont === 'serif' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                style={{ fontFamily: 'serif', fontSize: '18px' }}
              >
                Serif
              </button>
              <button
                onClick={() => setSelectedFont('monospace')}
                className={`px-4 py-2 rounded ${selectedFont === 'monospace' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
                style={{ fontFamily: 'monospace', fontSize: '18px' }}
              >
                Monospace
              </button>
            </div>
            <div className="border-2 border-gray-300 dark:border-gray-600 rounded-lg p-8 bg-white text-center">
              <p style={{ fontFamily: selectedFont, fontSize: '48px' }}>
                {typedSignature || 'Your signature'}
              </p>
            </div>
          </div>
        )}

        {signatureMode === 'upload' && (
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-12 text-center">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    if (onSave) {
                      onSave(event.target.result);
                    }
                  };
                  reader.readAsDataURL(file);
                }
              }}
              className="hidden"
              id="signature-upload"
            />
            <label
              htmlFor="signature-upload"
              className="cursor-pointer text-primary-600 hover:text-primary-700"
            >
              Click to upload signature image
            </label>
          </div>
        )}

        <div className="flex justify-end gap-3 mt-6">
          {signatureMode === 'draw' && (
            <Button onClick={clear} variant="secondary">
              Clear
            </Button>
          )}
          <Button onClick={onClose} variant="secondary">
            Cancel
          </Button>
          <Button onClick={save}>
            Save Signature
          </Button>
        </div>
      </div>
    </Modal>
  );
};
