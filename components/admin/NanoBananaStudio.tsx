'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Vehicle, VehicleImageRecord } from '@/lib/types';
import {
  Sparkles,
  Camera,
  Layers,
  Wand2,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  AlertTriangle,
  Info,
  Car,
} from 'lucide-react';

interface NanoBananaStudioProps {
  vehicles: Vehicle[];
  selectedVehicleId?: string;
  onAttachImage: (vehicleId: string, imageRecord: VehicleImageRecord, setAsHero: boolean) => void;
  onRemoveImage: (vehicleId: string, imageUrl: string) => void;
}

export function NanoBananaStudio({
  vehicles,
  selectedVehicleId,
  onAttachImage,
  onRemoveImage,
}: NanoBananaStudioProps) {
  const [userSelectedVehicleId, setUserSelectedVehicleId] = useState<string | null>(null);

  const activeVehicleId = userSelectedVehicleId || selectedVehicleId || (vehicles[0]?.id ?? '');
  const setActiveVehicleId = (id: string) => setUserSelectedVehicleId(id);

  const selectedVehicle = vehicles.find((v) => v.id === activeVehicleId) || vehicles[0];

  const [angle, setAngle] = useState<'hero-front' | 'rear-profile' | 'interior-cockpit' | 'wheel-detail' | 'sunset-motion'>('hero-front');
  const [environment, setEnvironment] = useState<'showroom' | 'studio' | 'coastal' | 'sunset' | 'urban-night'>('showroom');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '4:3' | '1:1' | '9:16'>('16:9');
  const [quality, setQuality] = useState<'standard' | 'high'>('standard');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isEnhancingPrompt, setIsEnhancingPrompt] = useState<boolean>(false);
  const [generatedResult, setGeneratedResult] = useState<{
    imageUrl: string;
    prompt: string;
    createdAt: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleEnhancePrompt = async () => {
    if (!selectedVehicle) return;
    setIsEnhancingPrompt(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brand: selectedVehicle.brand,
          model: selectedVehicle.model,
          year: selectedVehicle.year,
          edition: selectedVehicle.edition,
          exteriorColor: selectedVehicle.exteriorColor,
          interiorColor: selectedVehicle.interiorColor,
          bodyType: selectedVehicle.bodyType,
          theme: environment,
          cameraAngle: angle,
        }),
      });

      const data = await res.json();
      if (data.prompt) {
        setCustomPrompt(data.prompt);
      } else {
        setErrorMsg(data.error || 'Could not generate prompt');
      }
    } catch {
      setErrorMsg('Failed to connect to prompt generation service');
    } finally {
      setIsEnhancingPrompt(false);
    }
  };

  const handleGenerate = async () => {
    if (!selectedVehicle) return;
    setIsGenerating(true);
    setErrorMsg(null);
    setSuccessToast(null);

    try {
      const res = await fetch('/api/generate-vehicle-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brand: selectedVehicle.brand,
          model: selectedVehicle.model,
          edition: selectedVehicle.edition,
          year: selectedVehicle.year,
          bodyType: selectedVehicle.bodyType,
          exteriorColor: selectedVehicle.exteriorColor,
          interiorColor: selectedVehicle.interiorColor,
          angle,
          environment,
          customPrompt: customPrompt.trim() || undefined,
          aspectRatio,
          quality,
        }),
      });

      const data = await res.json();

      if (data.success && data.imageUrl) {
        setGeneratedResult({
          imageUrl: data.imageUrl,
          prompt: data.prompt,
          createdAt: data.createdAt,
        });
      } else {
        setErrorMsg(data.error || data.message || 'Image generation failed');
      }
    } catch {
      setErrorMsg('Network error while generating image with Nano Banana system');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApprove = (setAsHero: boolean) => {
    if (!generatedResult || !selectedVehicle) return;

    const record: VehicleImageRecord = {
      id: `img-${Date.now()}`,
      url: generatedResult.imageUrl,
      prompt: generatedResult.prompt,
      angle,
      aspectRatio,
      status: 'APPROVED',
      createdAt: new Date().toISOString(),
      isHero: setAsHero,
    };

    onAttachImage(selectedVehicle.id, record, setAsHero);
    setSuccessToast(
      setAsHero
        ? `Successfully published as the Main Hero image for ${selectedVehicle.brand} ${selectedVehicle.model}!`
        : `Added to the verified media gallery for ${selectedVehicle.brand} ${selectedVehicle.model}!`
    );
    setGeneratedResult(null);
    setTimeout(() => setSuccessToast(null), 5000);
  };

  const handleReject = () => {
    setGeneratedResult(null);
    setSuccessToast('Render dismissed. You can tweak lighting or camera angle and regenerate.');
    setTimeout(() => setSuccessToast(null), 4000);
  };

  if (!selectedVehicle) {
    return (
      <div className="p-8 text-center bg-[#0e1117] border border-zinc-800 rounded-lg text-zinc-400">
        <Car className="w-8 h-8 mx-auto mb-2 text-zinc-600" />
        No vehicle available to generate images for.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Studio Header Banner */}
      <div className="bg-gradient-to-r from-[#121620] via-[#0e1117] to-[#1a1215] border border-zinc-800 rounded-xl p-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-red-950/60 border border-red-800/50 text-red-400 text-xs font-mono mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>NANO BANANA AUTOMOTIVE VISION ENGINE</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              AI Vehicle Image Studio & Quality Control
            </h2>
            <p className="text-xs text-zinc-400 max-w-2xl mt-1">
              Generate consistent, hyper-realistic, raytraced automotive imagery matching the exact vehicle specifications. Every render must strictly preserve badge accuracy, paintwork, and aero kits.
            </p>
          </div>

          {/* Quick Vehicle Selector */}
          <div className="w-full md:w-72">
            <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">
              Active Vehicle Target
            </label>
            <select
              value={activeVehicleId}
              onChange={(e) => {
                setActiveVehicleId(e.target.value);
                setGeneratedResult(null);
                setErrorMsg(null);
              }}
              className="w-full bg-zinc-900 border border-zinc-700 text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-red-500 font-medium"
            >
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.year} {v.brand} {v.model} ({v.exteriorColor})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {successToast && (
        <div className="p-4 bg-emerald-950/80 border border-emerald-800/80 text-emerald-300 text-xs rounded-lg flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{successToast}</span>
          </div>
          <button onClick={() => setSuccessToast(null)} className="text-emerald-400 hover:text-emerald-200">
            &times;
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 bg-red-950/80 border border-red-800/80 text-red-300 text-xs rounded-lg flex items-start gap-3 animate-fadeIn">
          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-red-200">Generation Notice</p>
            <p className="mt-0.5 text-zinc-300">{errorMsg}</p>
            {errorMsg.includes('GEMINI_API_KEY') && (
              <p className="mt-1 text-[11px] text-zinc-400">
                You can configure your API key in the AI Studio Settings &gt; Secrets panel.
              </p>
            )}
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-red-400 hover:text-red-200">
            &times;
          </button>
        </div>
      )}

      {/* Main Studio Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Parameter Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Target Vehicle Specification Card */}
          <div className="bg-[#0e1117] border border-zinc-800 rounded-lg p-5">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
              <span className="text-xs font-mono uppercase text-zinc-400">Vehicle Identity Blueprint</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                VIN: {selectedVehicle.vin || 'VERIFIED-01'}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-400">Model:</span>
                <span className="text-white font-medium">{selectedVehicle.brand} {selectedVehicle.model}</span>
              </div>
              {selectedVehicle.edition && (
                <div className="flex justify-between">
                  <span className="text-zinc-400">Edition:</span>
                  <span className="text-zinc-300">{selectedVehicle.edition}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-zinc-400">Exterior Color:</span>
                <span className="text-white font-medium">{selectedVehicle.exteriorColor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Interior Spec:</span>
                <span className="text-zinc-300">{selectedVehicle.interiorColor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Body & Engine:</span>
                <span className="text-zinc-300">{selectedVehicle.bodyType} · {selectedVehicle.specs.engine}</span>
              </div>
            </div>
          </div>

          {/* Perspective & Angle Selector */}
          <div className="bg-[#0e1117] border border-zinc-800 rounded-lg p-5 space-y-4">
            <label className="block text-xs font-mono uppercase text-zinc-300">
              <Camera className="w-3.5 h-3.5 inline mr-1.5 text-red-500" />
              Camera Angle / Shot Type
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { id: 'hero-front', label: 'Front 3/4 Beauty', desc: 'Dramatic studio light' },
                { id: 'rear-profile', label: 'Rear 3/4 Diffuser', desc: 'Muscular tail & exhaust' },
                { id: 'interior-cockpit', label: 'Driver Cockpit', desc: 'Alcantara & gauges' },
                { id: 'wheel-detail', label: 'Brake / Wheel Macro', desc: 'Ceramic rotor close-up' },
                { id: 'sunset-motion', label: 'Highway Panning', desc: 'Coastal dusk dynamic' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setAngle(opt.id as typeof angle)}
                  className={`text-left p-2.5 rounded border transition-all ${
                    angle === opt.id
                      ? 'bg-red-950/40 border-red-500 text-white'
                      : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                  }`}
                >
                  <p className="text-xs font-medium">{opt.label}</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Environment & Lighting Preset */}
          <div className="bg-[#0e1117] border border-zinc-800 rounded-lg p-5 space-y-4">
            <label className="block text-xs font-mono uppercase text-zinc-300">
              <Layers className="w-3.5 h-3.5 inline mr-1.5 text-red-500" />
              Environment & Showroom Setting
            </label>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { id: 'showroom', label: 'Dark Showroom', desc: 'Slate floor softbox' },
                { id: 'studio', label: 'Studio Cyclorama', desc: 'Pure dark stage' },
                { id: 'coastal', label: 'Algiers Coastal Cliff', desc: 'Mediterranean dusk' },
                { id: 'sunset', label: 'Golden Hour Runway', desc: 'Warm amber glow' },
                { id: 'urban-night', label: 'Architectural Night', desc: 'Wet asphalt mood' },
              ].map((env) => (
                <button
                  key={env.id}
                  onClick={() => setEnvironment(env.id as typeof environment)}
                  className={`text-left p-2 rounded border transition-all ${
                    environment === env.id
                      ? 'bg-red-950/40 border-red-500 text-white'
                      : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <p className="font-medium text-[11px]">{env.label}</p>
                  <p className="text-[10px] text-zinc-400">{env.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Aspect Ratio & Quality Config */}
          <div className="bg-[#0e1117] border border-zinc-800 rounded-lg p-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5">
                  Aspect Ratio
                </label>
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  {(['16:9', '4:3', '1:1', '9:16'] as const).map((ar) => (
                    <button
                      key={ar}
                      onClick={() => setAspectRatio(ar)}
                      className={`py-1.5 px-2 rounded border text-center font-mono text-[11px] ${
                        aspectRatio === ar
                          ? 'bg-zinc-800 text-white border-zinc-600'
                          : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                      }`}
                    >
                      {ar}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5">
                  Model Quality
                </label>
                <div className="space-y-1.5">
                  <button
                    onClick={() => setQuality('standard')}
                    className={`w-full py-1.5 px-2 text-left rounded border text-xs ${
                      quality === 'standard'
                        ? 'bg-zinc-800 text-white border-zinc-600'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                    }`}
                  >
                    <span className="font-semibold block text-[11px]">Nano Banana Lite</span>
                    <span className="text-[10px] text-zinc-400">Fast generation</span>
                  </button>
                  <button
                    onClick={() => setQuality('high')}
                    className={`w-full py-1.5 px-2 text-left rounded border text-xs ${
                      quality === 'high'
                        ? 'bg-red-950/40 text-red-300 border-red-800'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                    }`}
                  >
                    <span className="font-semibold block text-[11px]">Nano Banana 2 (1K)</span>
                    <span className="text-[10px] text-zinc-400">High-res editorial</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Custom Prompt Builder */}
          <div className="bg-[#0e1117] border border-zinc-800 rounded-lg p-5 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono uppercase text-zinc-300">
                Custom Prompt / Directives
              </label>
              <button
                onClick={handleEnhancePrompt}
                disabled={isEnhancingPrompt}
                className="inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium text-red-400 hover:text-red-300 bg-red-950/40 hover:bg-red-900/60 border border-red-800/60 rounded transition-colors disabled:opacity-50"
              >
                <Wand2 className="w-3 h-3" />
                <span>{isEnhancingPrompt ? 'Enhancing...' : 'AI Enhance'}</span>
              </button>
            </div>

            <textarea
              rows={3}
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="Leave empty to use automatic prompt tailored to vehicle identity..."
              className="w-full bg-zinc-900 border border-zinc-700/80 rounded p-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-semibold text-xs tracking-wide uppercase rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-950/30 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin text-white" />
                <span>Synthesizing Authentic Automotive Render...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-white" />
                <span>Generate {selectedVehicle.brand} {selectedVehicle.model} Render</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: Live Render & QC Review (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Preview Screen */}
          <div className="bg-[#0e1117] border border-zinc-800 rounded-xl overflow-hidden flex flex-col min-h-[480px]">
            <div className="bg-zinc-900/80 border-b border-zinc-800 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span>ACTIVE MONITOR · {selectedVehicle.brand} {selectedVehicle.model}</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400">
                {aspectRatio} · {quality === 'high' ? '1K 4096px Pro' : 'Standard 1080p'}
              </span>
            </div>

            <div className="flex-1 bg-[#090b0e] p-6 flex items-center justify-center relative">
              {isGenerating ? (
                <div className="text-center space-y-4 max-w-sm">
                  <div className="relative w-20 h-20 mx-auto">
                    <div className="absolute inset-0 rounded-full border-2 border-red-500/20 border-t-red-500 animate-spin" />
                    <Sparkles className="w-8 h-8 text-red-500 absolute inset-0 m-auto animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-white">Nano Banana Automotive Engine</p>
                    <p className="text-xs text-zinc-400">
                      Computing photon raytracing, accurate paint reflections ({selectedVehicle.exteriorColor}), and studio lighting geometry...
                    </p>
                  </div>
                </div>
              ) : generatedResult ? (
                <div className="w-full space-y-4 animate-fadeIn">
                  <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-zinc-700 bg-black">
                    <Image
                      src={generatedResult.imageUrl}
                      alt="Generated Vehicle Render"
                      fill
                      className="object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="p-3 bg-zinc-900/80 border border-zinc-800 rounded text-xs text-zinc-300 space-y-1">
                    <p className="text-[10px] font-mono uppercase text-zinc-400">Generation Prompt String</p>
                    <p className="text-[11px] text-zinc-300 line-clamp-2">{generatedResult.prompt}</p>
                  </div>

                  {/* QC Action Bar */}
                  <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-left">
                      <p className="text-xs font-semibold text-white">Quality Control Decision</p>
                      <p className="text-[11px] text-zinc-400">Verify badge, wheels, and paint finish before publishing</p>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        onClick={handleReject}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded transition-colors"
                      >
                        <XCircle className="w-3.5 h-3.5 text-zinc-400" />
                        <span>Dismiss</span>
                      </button>

                      <button
                        onClick={() => handleApprove(false)}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-emerald-400 hover:text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-800/80 rounded transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve to Gallery</span>
                      </button>

                      <button
                        onClick={() => handleApprove(true)}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-500 rounded transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Set as Main Hero</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center max-w-md p-6 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-600">
                    <Camera className="w-7 h-7 text-zinc-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">Ready for Studio Synthesis</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Select a vehicle perspective on the left (Front 3/4, Cockpit, Diffuser) and click <strong className="text-zinc-300">Generate Render</strong> to produce an authentic studio asset via Google AI Studio Nano Banana.
                  </p>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded text-[11px] text-zinc-400 font-mono">
                    <Info className="w-3.5 h-3.5 text-red-500" />
                    <span>Auto-calibrated for Algerian Showroom lighting</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Current Vehicle Gallery Management */}
          <div className="bg-[#0e1117] border border-zinc-800 rounded-lg p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <h4 className="text-xs font-mono uppercase text-zinc-300">
                  Current Gallery Images ({selectedVehicle.images.length})
                </h4>
                <p className="text-[11px] text-zinc-400">Public media assets displayed for this vehicle</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {selectedVehicle.images.map((imgUrl, index) => (
                <div
                  key={index}
                  className="group relative aspect-video rounded-md overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition-all"
                >
                  <Image
                    src={imgUrl}
                    alt={`${selectedVehicle.brand} ${selectedVehicle.model} view ${index + 1}`}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />

                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                    {index === 0 ? (
                      <span className="px-1.5 py-0.5 bg-red-600 text-[9px] font-mono text-white rounded">
                        MAIN HERO
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          const record: VehicleImageRecord = {
                            id: `hero-${Date.now()}`,
                            url: imgUrl,
                            prompt: 'Promoted from gallery to hero',
                            angle: 'hero-front',
                            aspectRatio: '16:9',
                            status: 'APPROVED',
                            createdAt: new Date().toISOString(),
                            isHero: true,
                          };
                          onAttachImage(selectedVehicle.id, record, true);
                        }}
                        title="Set as Main Hero"
                        className="p-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] rounded px-1.5 font-medium"
                      >
                        Set Hero
                      </button>
                    )}

                    {selectedVehicle.images.length > 1 && (
                      <button
                        onClick={() => {
                          if (confirm('Remove this photo from the vehicle gallery?')) {
                            onRemoveImage(selectedVehicle.id, imgUrl);
                          }
                        }}
                        title="Remove image"
                        className="p-1 bg-red-950 hover:bg-red-800 text-red-300 rounded text-[10px]"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
