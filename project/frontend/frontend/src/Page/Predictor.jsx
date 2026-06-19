import React, { useState, useRef, useEffect } from 'react';
import Lottie from 'react-lottie';
import scanningAnimation from '../assets/Animation - 1743270590172.json';
import successAnimation from '../assets/Animation - 1743270775700.json';

function Predictor() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [confidence, setConfidence] = useState(null);
  const [loading, setLoading] = useState(false);
  const [animationState, setAnimationState] = useState("idle"); 
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  const successAnimationRef = useRef(null);

  const diseaseNames = {
    0: "Healthy",
    1: "Yellow",
    2: "RedRot",
    3: "Mosaic",
    4: "Rust"
  };

  // Handle animation completion
  useEffect(() => {
    if (animationState === "success") {
      const timer = setTimeout(() => {
        setAnimationState("complete");
        setLoading(false);
      }, 1500); // Allow success animation to play fully
      
      return () => clearTimeout(timer);
    }
  }, [animationState]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setResult(null);
      setConfidence(null);
      setError(null);
      setAnimationState("idle");
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setError("Please select a sugarcane leaf image to analyze");
      return;
    }

    setLoading(true);
    setError(null);
    setAnimationState("scanning");

    setTimeout(async () => {
      const formData = new FormData();
      formData.append("file", selectedFile);
  
      try {
        const response = await fetch("http://127.0.0.1:5000/predict", {
          method: "POST",
          body: formData,
        });
  
        if (!response.ok) {
          throw new Error("Server error occurred");
        }
  
        const data = await response.json();
        console.log(data);
        setResult(data.class_index);
        setConfidence(data.confidence);
        
        // Transition to success animation
        setAnimationState("success");
      } catch (err) {
        setError("Error processing image. Please try again.");
        console.error(err);
        setAnimationState("idle");
        setLoading(false);
      }
    }, 2000);
  };

  const resetForm = () => {
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setConfidence(null);
    setError(null);
    setAnimationState("idle");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const scanningLottieOptions = {
    loop: true,
    autoplay: true,
    animationData: scanningAnimation,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice"
    }
  };

  const successLottieOptions = {
    loop: false,
    autoplay: true,
    animationData: successAnimation,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice"
    },
    eventListeners: [
      {
        eventName: 'complete',
        callback: () => {
          // Optional: Add a callback for when the animation completes naturally
          console.log('Success animation completed');
        }
      }
    ]
  };

  // Function to render the right animation content based on state
  const renderAnimationContent = () => {
    switch(animationState) {
      case "scanning":
        return (
          <div className="bg-white rounded-xl shadow-xl p-6 flex flex-col items-center justify-center">
            <div className="w-64 h-64">
              <Lottie 
                options={scanningLottieOptions}
                isClickToPauseDisabled={true}
              />
            </div>
            <h2 className="text-xl font-semibold text-green-800 mt-4">
              Analyzing your leaf...
            </h2>
            <p className="text-gray-600 text-center mt-2">
              Our AI is examining the leaf image to identify any diseases.
              This will only take a moment.
            </p>
          </div>
        );
      case "success":
        return (
          <div className="bg-white rounded-xl shadow-xl p-6 flex flex-col items-center justify-center">
            <div className="w-64 h-64">
              <Lottie 
                options={successLottieOptions}
                isClickToPauseDisabled={true}
                ref={successAnimationRef}
              />
            </div>
            <h2 className="text-xl font-semibold text-green-800">
              Analysis Complete!
            </h2>
          </div>
        );
      case "complete":
      case "idle":
      default:
        if (result !== null) {
          return (
            <div className="bg-white rounded-xl shadow-xl p-6">
              <h2 className="text-xl font-semibold text-green-800 mb-4">Analysis Result</h2>
              
              <div className="mb-4 p-4 rounded-lg bg-green-50 border border-green-200">
                <h3 className="text-lg font-medium text-green-800">Diagnosis:</h3>
                <p className="text-2xl font-bold mt-2 text-green-900">
                  {diseaseNames[result] || `Unknown Disease (Class ${result})`}
                </p>
                {confidence && (
                  <p className="text-sm text-gray-600 mt-1">
                    Confidence: {(confidence * 100).toFixed(2)}%
                  </p>
                )}
              </div>
              
              <div className="mb-4">
                <h3 className="text-lg font-medium text-green-800 mb-2">Description:</h3>
                <p className="text-gray-700">
                  {result === 0 ? (
                    "This leaf appears to be healthy with no visible signs of disease. Continue with standard care practices."
                  ) : (
                    "This leaf shows symptoms characteristic of the identified disease. Prompt treatment is recommended to prevent spread."
                  )}
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-green-800 mb-2">Recommended Action:</h3>
                <ul className="space-y-2 text-gray-700">
                  {result === 0 ? (
                    <>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        Continue regular monitoring and maintenance
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        Maintain proper irrigation and fertilization schedules
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="flex items-start">
                        <span className="text-yellow-500 mr-2">⚠</span>
                        Isolate affected plants if possible
                      </li>
                      <li className="flex items-start">
                        <span className="text-yellow-500 mr-2">⚠</span>
                        Apply appropriate treatment specific to the identified disease
                      </li>
                      <li className="flex items-start">
                        <span className="text-yellow-500 mr-2">⚠</span>
                        Consider consulting with an agricultural specialist
                      </li>
                    </>
                  )}
                </ul>
              </div>
              
              <button 
                onClick={resetForm}
                className="mt-6 w-full py-3 rounded-lg font-medium bg-green-100 text-green-700 hover:bg-green-200 transition duration-300"
              >
                Analyze Another Image
              </button>
            </div>
          );
        } else {
          return (
            <div className="bg-white rounded-xl shadow-xl p-6">
              <h2 className="text-xl font-semibold text-green-800 mb-4">How It Works</h2>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-green-100 rounded-full p-2 mr-3">
                    <span className="text-green-600 text-xl font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">Take a Photo</h3>
                    <p className="text-gray-600">Capture a clear image of the sugarcane leaf you want to analyze</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-green-100 rounded-full p-2 mr-3">
                    <span className="text-green-600 text-xl font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">Upload Image</h3>
                    <p className="text-gray-600">Upload the image using our simple interface</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-green-100 rounded-full p-2 mr-3">
                    <span className="text-green-600 text-xl font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">Get Analysis</h3>
                    <p className="text-gray-600">Our AI will analyze the image and identify any diseases</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-green-100 rounded-full p-2 mr-3">
                    <span className="text-green-600 text-xl font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">Take Action</h3>
                    <p className="text-gray-600">Follow the recommended actions to protect your crops</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-yellow-400 mt-0.5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
                  </svg>
                  <p className="text-sm text-yellow-700">
                    For best results, ensure the leaf is well-lit and the image is clear. Avoid shadows and blurry images.
                  </p>
                </div>
              </div>
            </div>
          );
        }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 flex flex-col items-center">
      <header className="w-full py-6 bg-green-700 shadow-lg">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center">Sugarcane Leaf Disease Detector</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 flex-grow flex flex-col md:flex-row gap-8 items-center md:items-start justify-center">
        <div className="w-full md:w-1/2 max-w-lg">
          <div className="bg-white rounded-xl shadow-xl p-6 mb-6">
            <h2 className="text-xl font-semibold text-green-800 mb-4">Upload Leaf Image</h2>
            <p className="text-gray-600 mb-4">
              Take a clear photo of a sugarcane leaf and upload it below to identify any potential diseases.
            </p>
            
            <div 
              className={`border-2 border-dashed ${loading ? 'border-gray-300 cursor-not-allowed' : 'border-green-300 cursor-pointer hover:bg-green-50'} rounded-lg p-4 mb-4 flex flex-col items-center justify-center transition duration-300`}
              onClick={!loading ? handleUploadClick : undefined}
            >
              {preview ? (
                <div className="w-full">
                  <img 
                    src={preview} 
                    alt="Preview" 
                    className="mx-auto max-h-64 rounded" 
                  />
                </div>
              ) : (
                <div className="text-center py-8">
                  <svg className={`w-16 h-16 mx-auto ${loading ? 'text-gray-400' : 'text-green-500'} mb-2`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <p className={`font-medium ${loading ? 'text-gray-500' : 'text-green-700'}`}>
                    {loading ? "Processing current image..." : "Click to upload an image or drag and drop"}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">JPG, PNG files accepted</p>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange} 
                accept="image/*" 
                disabled={loading}
                className="hidden" 
              />
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={handleSubmit}
                disabled={!selectedFile || loading}
                className={`w-full py-3 rounded-lg font-medium ${!selectedFile || loading 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-green-600 text-white hover:bg-green-700'} transition duration-300`}
              >
                {loading ? "Analyzing..." : "Analyze Image"}
              </button>
              
              {selectedFile && !loading && (
                <button 
                  onClick={resetForm}
                  className="py-3 px-4 rounded-lg font-medium bg-gray-200 text-gray-700 hover:bg-gray-300 transition duration-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                  </svg>
                </button>
              )}
            </div>
            
            {error && (
              <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg">
                {error}
              </div>
            )}
          </div>
        </div>
        
        <div className="w-full md:w-1/2 max-w-lg">
          {renderAnimationContent()}
        </div>
      </main>
      
      <footer className="w-full py-4 bg-green-800 text-center text-green-200 mt-auto">
        <p>© 2025 Sugarcane Leaf Disease Detector | AI-Powered Agricultural Tool</p>
      </footer>
    </div>
  );
}

export default Predictor;