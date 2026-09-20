import React, { useState, useEffect, useRef } from 'react';
import { 
  Wifi, Radio, Zap, BatteryCharging, ShieldAlert, Download, 
  Send, RefreshCw, Volume2, Mic, MicOff, CheckCircle2, 
  Share2, Compass, Activity, Server, PlusCircle, Sparkles, 
  FileText, ExternalLink, Globe, AlertTriangle, Play, Pause, ChevronRight, QrCode
} from 'lucide-react';
import { SovereignMeshNode, MeshPacketMessage, IntranetDocument } from '../types';
import { INITIAL_SOVEREIGN_MESH_NODES, INITIAL_MESH_PACKETS, INTRANET_DOCUMENTS } from '../data/sovereignIspData';

interface SovereignIspPortalProps {
  isOpen: boolean;
  onClose: () => void;
  onHostNewNode?: (node: SovereignMeshNode) => void;
}

export const SovereignIspPortal: React.FC<SovereignIspPortalProps> = ({
  isOpen,
  onClose,
  onHostNewNode
}) => {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<'nodes' | 'walkie' | 'intranet' | 'host' | 'voucher'>('nodes');

  // Mesh Nodes State
  const [nodes, setNodes] = useState<SovereignMeshNode[]>(INITIAL_SOVEREIGN_MESH_NODES);
  const [selectedNode, setSelectedNode] = useState<SovereignMeshNode | null>(INITIAL_SOVEREIGN_MESH_NODES[0]);

  // Walkie-Talkie & Mesh Packet Messages
  const [packets, setPackets] = useState<MeshPacketMessage[]>(INITIAL_MESH_PACKETS);
  const [activeChannel, setActiveChannel] = useState<'emergency' | 'marine_surf' | 'traders' | 'community'>('emergency');
  const [messageInput, setMessageInput] = useState('');
  const [senderCallsign, setSenderCallsign] = useState('LOCAL-USER-PORT');
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [micPermissionGranted, setMicPermissionGranted] = useState(false);

  // Speed Test Simulator State
  const [isTestingSpeed, setIsTestingSpeed] = useState(false);
  const [testResults, setTestResults] = useState<{ pingMs: number; downloadMbps: number; uploadMbps: number } | null>({
    pingMs: 4,
    downloadMbps: 218.4,
    uploadMbps: 34.2
  });

  // Host Node Form State
  const [hostForm, setHostForm] = useState({
    name: '',
    type: 'Bach Citizen Mesh Repeater' as const,
    location: '',
    powerSource: 'Solar + LiFePO4 Battery' as const,
    frequency: '915 MHz LoRa Meshtastic + 2.4GHz Hotspot',
    operator: '',
    publicSsid: 'SovereignISP_Bach_Community',
    emergencyRadioChannel: 'Ch 3 - Artisan & Pop-up Traders'
  });
  const [hostSuccess, setHostSuccess] = useState(false);

  // Community Voucher State
  const [voucherCode, setVoucherCode] = useState('PW-MESH-2026-FREE');
  const [voucherHours, setVoucherHours] = useState('24');

  // Audio Context for Radio Beep & Web Audio
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Play Roger Beep / Transmission Chirp
  const playRogerBeep = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = audioCtxRef.current || new AudioCtx();
      audioCtxRef.current = ctx;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (e) {
      console.log('Audio beep fallback', e);
    }
  };

  // Run Speed / Latency Test
  const handleRunSpeedTest = () => {
    setIsTestingSpeed(true);
    setTestResults(null);

    setTimeout(() => {
      setTestResults({
        pingMs: Math.floor(Math.random() * 6) + 3, // 3 - 8 ms
        downloadMbps: Math.floor(Math.random() * 40) + 195, // 195 - 235 Mbps
        uploadMbps: Math.floor(Math.random() * 15) + 28 // 28 - 43 Mbps
      });
      setIsTestingSpeed(false);
    }, 1600);
  };

  // Send packet message
  const handleSendPacket = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!messageInput.trim()) return;

    setIsTransmitting(true);
    playRogerBeep();

    const newPkt: MeshPacketMessage = {
      id: `pkt-${Date.now()}`,
      channel: activeChannel,
      senderCallsign: senderCallsign.toUpperCase().trim() || 'LOCAL-BACH',
      nodeOrigin: selectedNode?.name || 'Sunset Beach Gateway (Node-01)',
      timestamp: 'Just now',
      text: messageInput.trim(),
      hops: 1,
      signalRssi: -52
    };

    setTimeout(() => {
      setPackets((prev) => [newPkt, ...prev]);
      setMessageInput('');
      setIsTransmitting(false);
    }, 400);
  };

  // Handle Walkie-Talkie Voice Transmission
  const toggleVoiceRecording = async () => {
    if (!isRecordingVoice) {
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          setMicPermissionGranted(true);
          // Stop stream tracks immediately since this is simulated / live visual indicator
          stream.getTracks().forEach((t) => t.stop());
        }
      } catch (err) {
        console.log('Mic request info', err);
      }
      setIsRecordingVoice(true);
      playRogerBeep();
    } else {
      setIsRecordingVoice(false);
      playRogerBeep();
      // Transmit audio packet
      const voicePkt: MeshPacketMessage = {
        id: `pkt-voice-${Date.now()}`,
        channel: activeChannel,
        senderCallsign: senderCallsign.toUpperCase().trim() || 'LOCAL-BACH',
        nodeOrigin: selectedNode?.name || 'Sunset Beach Gateway (Node-01)',
        timestamp: 'Just now',
        text: '🎙️ [Voice Dispatch Relayed across 915MHz LoRa Mesh]',
        isVoice: true,
        audioDurationSeconds: 4,
        hops: 1,
        signalRssi: -49
      };
      setPackets((prev) => [voicePkt, ...prev]);
    }
  };

  // Handle New Node Registration
  const handleHostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hostForm.name || !hostForm.location || !hostForm.operator) return;

    const newNode: SovereignMeshNode = {
      id: `node-${Date.now()}`,
      name: hostForm.name,
      type: hostForm.type,
      location: hostForm.location,
      coordinates: { x: Math.floor(Math.random() * 50) + 25, y: Math.floor(Math.random() * 50) + 25 },
      status: 'online',
      powerSource: hostForm.powerSource,
      batteryPercent: 100,
      solarWatts: hostForm.powerSource.includes('Solar') ? 200 : 0,
      frequency: hostForm.frequency,
      signalStrengthDbm: -50,
      connectedClients: 1,
      bandwidthUsedGb: 0.1,
      hostOperator: hostForm.operator,
      emergencyRadioChannel: hostForm.emergencyRadioChannel,
      publicSsid: hostForm.publicSsid,
      uptimeHours: 1,
      isCommunityStarlinkRelay: hostForm.type.includes('Starlink')
    };

    setNodes((prev) => [newNode, ...prev]);
    setSelectedNode(newNode);
    if (onHostNewNode) onHostNewNode(newNode);

    setHostSuccess(true);
    setTimeout(() => {
      setHostSuccess(false);
      setActiveTab('nodes');
    }, 2000);
  };

  // Filter packets by active channel
  const filteredPackets = packets.filter((p) => {
    if (activeChannel === 'emergency') return p.channel === 'emergency';
    if (activeChannel === 'marine_surf') return p.channel === 'marine_surf';
    if (activeChannel === 'traders') return p.channel === 'traders';
    return p.channel === 'community';
  });

  // Calculate totals
  const totalClients = nodes.reduce((sum, n) => sum + n.connectedClients, 0);
  const totalBandwidth = nodes.reduce((sum, n) => sum + n.bandwidthUsedGb, 0).toFixed(1);
  const onlineNodes = nodes.filter((n) => n.status === 'online' || n.status === 'mesh_relaying').length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-teal-500/40 my-4 flex flex-col max-h-[94vh] text-white">
        
        {/* Top Sovereign ISP Status Header */}
        <div className="bg-gradient-to-r from-slate-950 via-teal-950 to-slate-950 p-5 sm:p-6 border-b border-teal-800/40 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors"
            aria-label="Close modal"
          >
            ✕
          </button>

          {/* Badge & Title */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-teal-500 to-cyan-500 text-slate-950 rounded-2xl shadow-lg shadow-teal-500/20">
              <Wifi className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-extrabold tracking-widest text-teal-300 uppercase bg-teal-900/80 px-2.5 py-0.5 rounded-full border border-teal-600/50">
                  Port Waikato Sovereign ISP
                </span>
                <span className="text-xs text-emerald-400 flex items-center gap-1 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  Mesh Operational
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-white tracking-tight mt-0.5">
                Community Mesh Network & Off-Grid Edge Infrastructure
              </h2>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-teal-900/40 text-xs">
            <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Active Nodes</span>
              <span className="font-bold text-teal-300 text-sm">{onlineNodes} / {nodes.length} Online</span>
            </div>
            <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Connected Users</span>
              <span className="font-bold text-cyan-300 text-sm">{totalClients} Locals</span>
            </div>
            <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Mesh Traffic (24h)</span>
              <span className="font-bold text-amber-300 text-sm">{totalBandwidth} GB</span>
            </div>
            <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Local Uplink</span>
              <span className="font-bold text-emerald-400 text-sm">Starlink + LoRa 915</span>
            </div>
          </div>

          {/* Navigation Bar */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-teal-900/30 overflow-x-auto text-xs font-semibold scrollbar-none">
            <button
              onClick={() => setActiveTab('nodes')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'nodes'
                  ? 'bg-teal-400 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Server className="w-4 h-4" />
              <span>1. Mesh Nodes & Telemetry</span>
            </button>

            <button
              onClick={() => setActiveTab('walkie')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'walkie'
                  ? 'bg-teal-400 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Radio className="w-4 h-4" />
              <span>2. P2P Walkie-Talkie & Radio Relay</span>
            </button>

            <button
              onClick={() => setActiveTab('intranet')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'intranet'
                  ? 'bg-teal-400 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Download className="w-4 h-4" />
              <span>3. Off-Grid Intranet & Edge Cache</span>
            </button>

            <button
              onClick={() => setActiveTab('host')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'host'
                  ? 'bg-teal-400 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>4. Host a Mesh Node</span>
            </button>

            <button
              onClick={() => setActiveTab('voucher')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'voucher'
                  ? 'bg-teal-400 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <QrCode className="w-4 h-4" />
              <span>5. Free WiFi Voucher</span>
            </button>
          </div>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 bg-slate-950/60">

          {/* TAB 1: MESH NODES & TELEMETRY */}
          {activeTab === 'nodes' && (
            <div className="space-y-6">
              
              {/* Interactive Speed & Mesh Ping Widget */}
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-cyan-500/20 text-cyan-400 rounded-xl border border-cyan-500/30">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      Live Sovereign Edge Latency & Bandwidth
                    </h4>
                    <p className="text-xs text-slate-400">
                      Testing packet routing from your browser through Sunset Beach Gateway & Starlink Uplink
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  {testResults && (
                    <div className="flex items-center gap-3 text-xs font-mono">
                      <span className="bg-slate-800 px-2.5 py-1 rounded-lg text-emerald-400 border border-slate-700">
                        ⚡ Ping: {testResults.pingMs}ms
                      </span>
                      <span className="bg-slate-800 px-2.5 py-1 rounded-lg text-cyan-300 border border-slate-700">
                        ↓ {testResults.downloadMbps} Mbps
                      </span>
                      <span className="bg-slate-800 px-2.5 py-1 rounded-lg text-teal-300 border border-slate-700">
                        ↑ {testResults.uploadMbps} Mbps
                      </span>
                    </div>
                  )}

                  <button
                    onClick={handleRunSpeedTest}
                    disabled={isTestingSpeed}
                    className="px-3.5 py-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isTestingSpeed ? 'animate-spin' : ''}`} />
                    <span>{isTestingSpeed ? 'Testing...' : 'Retest Mesh'}</span>
                  </button>
                </div>
              </div>

              {/* Node Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {nodes.map((node) => {
                  const isSelected = selectedNode?.id === node.id;
                  return (
                    <div
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                        isSelected
                          ? 'bg-slate-900 border-teal-400 shadow-lg shadow-teal-500/10 scale-102'
                          : 'bg-slate-900/70 hover:bg-slate-900 border-slate-800'
                      }`}
                    >
                      <div>
                        {/* Node Header */}
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-teal-950 text-teal-300 border border-teal-800/80 px-2 py-0.5 rounded">
                            {node.type}
                          </span>
                          <span className="text-xs font-bold flex items-center gap-1 text-emerald-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                            Online
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-white mt-2">
                          {node.name}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{node.location}</p>
                      </div>

                      {/* Node Telemetry Box */}
                      <div className="p-2.5 bg-slate-950/80 rounded-xl border border-slate-800 text-[11px] space-y-1.5 font-mono">
                        <div className="flex items-center justify-between text-slate-300">
                          <span className="flex items-center gap-1"><BatteryCharging className="w-3.5 h-3.5 text-emerald-400" /> Battery:</span>
                          <span className="font-bold text-emerald-400">{node.batteryPercent}% ({node.powerSource.split(' ')[0]})</span>
                        </div>
                        {node.solarWatts > 0 && (
                          <div className="flex items-center justify-between text-slate-300">
                            <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5 text-amber-400" /> Solar Gen:</span>
                            <span className="font-bold text-amber-400">{node.solarWatts}W</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between text-slate-300">
                          <span className="flex items-center gap-1"><Wifi className="w-3.5 h-3.5 text-cyan-400" /> Clients:</span>
                          <span className="font-bold text-cyan-300">{node.connectedClients} active</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-400 pt-1 border-t border-slate-800/80">
                          <span>SSID:</span>
                          <span className="text-teal-300 truncate max-w-[130px]">{node.publicSsid}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                        <span>Host: {node.hostOperator.split(' ')[0]}</span>
                        <span className="text-teal-400 font-semibold">{node.emergencyRadioChannel.split('-')[0]}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Selected Node Deep Dive */}
              {selectedNode && (
                <div className="p-5 bg-gradient-to-br from-slate-900 to-teal-950/40 border border-teal-500/30 rounded-2xl space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-xs text-teal-400 font-bold uppercase tracking-wider">
                        Selected Node Details
                      </span>
                      <h3 className="text-lg font-bold text-white">{selectedNode.name}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-lg border border-slate-700 font-mono">
                        RSSI: {selectedNode.signalStrengthDbm} dBm
                      </span>
                      <span className="text-xs bg-teal-950 text-teal-300 px-3 py-1 rounded-lg border border-teal-800 font-mono">
                        Freq: {selectedNode.frequency}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Host Operator</span>
                      <p className="font-bold text-white mt-0.5">{selectedNode.hostOperator}</p>
                    </div>
                    <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Emergency Radio Relay</span>
                      <p className="font-bold text-amber-300 mt-0.5">{selectedNode.emergencyRadioChannel}</p>
                    </div>
                    <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                      <span className="text-slate-400">Public Mesh SSID</span>
                      <p className="font-bold text-teal-300 mt-0.5 font-mono">{selectedNode.publicSsid}</p>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 2: P2P WALKIE-TALKIE & RADIO RELAY */}
          {activeTab === 'walkie' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Channel Selector & Push-To-Talk Control */}
              <div className="space-y-4">
                
                {/* Radio Control Unit */}
                <div className="p-5 bg-slate-900 border border-teal-500/40 rounded-2xl space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <Radio className="w-5 h-5 text-teal-400 animate-pulse" />
                      <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                        P2P Radio Transceiver
                      </span>
                    </div>
                    <span className="text-[10px] bg-red-950 text-red-400 border border-red-800/80 px-2 py-0.5 rounded font-mono font-bold">
                      TX / RX LIVE
                    </span>
                  </div>

                  {/* Channel Buttons */}
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">
                      Select Radio Channel:
                    </label>
                    <button
                      onClick={() => setActiveChannel('emergency')}
                      className={`w-full p-2.5 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between ${
                        activeChannel === 'emergency'
                          ? 'bg-rose-600 text-white shadow-md'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <span>🚩 Ch 1: SLS & Port Emergency</span>
                      <span className="text-[10px] font-mono opacity-80">477.025 MHz</span>
                    </button>

                    <button
                      onClick={() => setActiveChannel('marine_surf')}
                      className={`w-full p-2.5 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between ${
                        activeChannel === 'marine_surf'
                          ? 'bg-cyan-600 text-white shadow-md'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <span>🌊 Ch 2: Marine & Swell VHF</span>
                      <span className="text-[10px] font-mono opacity-80">VHF Ch 16/67</span>
                    </button>

                    <button
                      onClick={() => setActiveChannel('traders')}
                      className={`w-full p-2.5 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between ${
                        activeChannel === 'traders'
                          ? 'bg-teal-600 text-white shadow-md'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <span>☕ Ch 3: Pop-up Traders & Coffee</span>
                      <span className="text-[10px] font-mono opacity-80">477.100 MHz</span>
                    </button>

                    <button
                      onClick={() => setActiveChannel('community')}
                      className={`w-full p-2.5 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between ${
                        activeChannel === 'community'
                          ? 'bg-amber-600 text-slate-950 shadow-md'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <span>📻 Ch 4: Dune & Bach Chatter</span>
                      <span className="text-[10px] font-mono opacity-80">915 MHz Mesh</span>
                    </button>
                  </div>

                  {/* Callsign input */}
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Your Callsign / Handle:
                    </label>
                    <input
                      type="text"
                      value={senderCallsign}
                      onChange={(e) => setSenderCallsign(e.target.value)}
                      placeholder="e.g. BACH-42-SUNSET"
                      className="w-full p-2 bg-slate-950 border border-slate-700 rounded-xl text-xs font-mono text-teal-300 uppercase"
                    />
                  </div>

                  {/* Push-to-Talk Button */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={toggleVoiceRecording}
                      className={`w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95 ${
                        isRecordingVoice
                          ? 'bg-red-600 text-white animate-pulse shadow-red-600/40 ring-4 ring-red-500/40'
                          : 'bg-teal-500 hover:bg-teal-400 text-slate-950 shadow-teal-500/20'
                      }`}
                    >
                      {isRecordingVoice ? (
                        <>
                          <MicOff className="w-5 h-5" />
                          <span>TRANSMITTING... CLICK TO RELEASE</span>
                        </>
                      ) : (
                        <>
                          <Mic className="w-5 h-5" />
                          <span>HOLD / CLICK TO TALK (PTT)</span>
                        </>
                      )}
                    </button>
                    <p className="text-[10px] text-slate-400 text-center mt-2">
                      Web Audio synth tone + LoRa mesh packet voice broadcast
                    </p>
                  </div>
                </div>

              </div>

              {/* Live Mesh Packet Feed */}
              <div className="lg:col-span-2 space-y-4">
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-ping"></span>
                    <h4 className="text-sm font-bold text-white">
                      Live Mesh Transmission Log ({filteredPackets.length} Packets)
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    Channel: {activeChannel.toUpperCase()}
                  </span>
                </div>

                {/* Packet Message Feed */}
                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {filteredPackets.map((pkt) => (
                    <div
                      key={pkt.id}
                      className="p-3.5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2 hover:border-teal-500/50 transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-teal-300 bg-teal-950 px-2 py-0.5 rounded border border-teal-800">
                            {pkt.senderCallsign}
                          </span>
                          <span className="text-[10px] text-slate-400">via {pkt.nodeOrigin}</span>
                        </div>
                        <span className="text-[10px] text-slate-500">{pkt.timestamp}</span>
                      </div>

                      <p className="text-xs text-slate-200 leading-relaxed font-sans">
                        {pkt.text}
                      </p>

                      <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono pt-1 border-t border-slate-800/60">
                        <span>Hops: {pkt.hops}</span>
                        <span>RSSI: {pkt.signalRssi} dBm</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Message Input Box */}
                <form onSubmit={handleSendPacket} className="flex gap-2">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder={`Transmit message to ${activeChannel.toUpperCase()}...`}
                    className="flex-1 p-3 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500"
                  />
                  <button
                    type="submit"
                    disabled={isTransmitting || !messageInput.trim()}
                    className="px-5 py-3 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Broadcast</span>
                  </button>
                </form>
              </div>

            </div>
          )}

          {/* TAB 3: OFF-GRID INTRANET & EDGE CACHE */}
          {activeTab === 'intranet' && (
            <div className="space-y-6">
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Download className="w-4 h-4 text-teal-400" /> Offline Edge Intranet Cache
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    These essential town resources are stored directly on local Port Waikato Sovereign nodes for 100% off-grid reliability during storms.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(INTRANET_DOCUMENTS, null, 2));
                    const downloadAnchor = document.createElement('a');
                    downloadAnchor.setAttribute("href", dataStr);
                    downloadAnchor.setAttribute("download", "port_waikato_offline_intranet_bundle.json");
                    document.body.appendChild(downloadAnchor);
                    downloadAnchor.click();
                    downloadAnchor.remove();
                  }}
                  className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-md shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full Offline Pack</span>
                </button>
              </div>

              {/* Intranet Document List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {INTRANET_DOCUMENTS.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3 flex flex-col justify-between hover:border-teal-500/50 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-950 text-teal-300 px-2 py-0.5 rounded border border-teal-800">
                          {doc.category}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">{doc.sizeKb} KB</span>
                      </div>
                      <h4 className="text-sm font-bold text-white mt-2 font-serif">
                        {doc.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {doc.summary}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-slate-500">{doc.lastSynced}</span>
                      <button
                        onClick={() => alert(`Opening cached document: ${doc.title}\n\nSummary:\n${doc.summary}\n\nStatus: Synced & Verified on Local Node.`)}
                        className="text-xs font-bold text-teal-400 hover:text-teal-300 flex items-center gap-1"
                      >
                        <span>View Document</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: HOST A SOVEREIGN NODE */}
          {activeTab === 'host' && (
            <div className="max-w-2xl mx-auto space-y-6">
              
              {hostSuccess ? (
                <div className="p-10 text-center space-y-4 bg-slate-900 border border-emerald-500/40 rounded-3xl">
                  <div className="w-16 h-16 bg-emerald-500 text-slate-950 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30 animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-serif">
                    Sovereign Node Successfully Registered!
                  </h3>
                  <p className="text-xs text-emerald-300">
                    Your property or shop has been connected to the Port Waikato mesh network. Telemetry packets are now routing through your node.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleHostSubmit} className="p-6 bg-slate-900 border border-teal-500/30 rounded-3xl space-y-4">
                  <div className="border-b border-slate-800 pb-3">
                    <h3 className="text-lg font-bold text-white font-serif">
                      Register Your Property / Shop as a Sovereign Mesh Node
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Help expand community coverage for Sunset Beach, river dunes, and local pop-up vendors.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                        Node Name *
                      </label>
                      <input
                        type="text"
                        value={hostForm.name}
                        onChange={(e) => setHostForm({ ...hostForm, name: e.target.value })}
                        placeholder="e.g. Sunset Dunes Bach Node (Node-07)"
                        className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-teal-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                        Node Hardware Type *
                      </label>
                      <select
                        value={hostForm.type}
                        onChange={(e) => setHostForm({ ...hostForm, type: e.target.value as any })}
                        className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-teal-500"
                      >
                        <option value="Bach Citizen Mesh Repeater">Bach Citizen Mesh Repeater (WiFi + LoRa)</option>
                        <option value="Starlink Gateway Node">Starlink Shared Uplink Gateway</option>
                        <option value="Solar LoRa 915MHz Relay">Solar Off-Grid LoRa 915MHz Pole</option>
                        <option value="5.8GHz AirMax Backhaul">5.8 GHz Point-to-Point Dish Backhaul</option>
                        <option value="Public WiFi Hotspot Node">Public WiFi Hotspot Access Point</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                        Property Spot Location *
                      </label>
                      <input
                        type="text"
                        value={hostForm.location}
                        onChange={(e) => setHostForm({ ...hostForm, location: e.target.value })}
                        placeholder="e.g. 28 Ocean View Road, Sunset Beach"
                        className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-teal-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                        Host Operator / Family Name *
                      </label>
                      <input
                        type="text"
                        value={hostForm.operator}
                        onChange={(e) => setHostForm({ ...hostForm, operator: e.target.value })}
                        placeholder="e.g. Steve & Aroha"
                        className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-teal-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                        Power Backup Method
                      </label>
                      <select
                        value={hostForm.powerSource}
                        onChange={(e) => setHostForm({ ...hostForm, powerSource: e.target.value as any })}
                        className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white"
                      >
                        <option value="Solar + LiFePO4 Battery">Solar + LiFePO4 (100% Off-Grid)</option>
                        <option value="Mains + Smart UPS">Mains Power + Smart Battery UPS</option>
                        <option value="Generator Off-Grid">Generator Standby</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                        Public Guest WiFi SSID
                      </label>
                      <input
                        type="text"
                        value={hostForm.publicSsid}
                        onChange={(e) => setHostForm({ ...hostForm, publicSsid: e.target.value })}
                        placeholder="SovereignISP_Bach_Free"
                        className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs font-mono text-teal-300"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex justify-end gap-3">
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Deploy & Publish Mesh Node</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          )}

          {/* TAB 5: FREE COMMUNITY WIFI VOUCHER */}
          {activeTab === 'voucher' && (
            <div className="max-w-md mx-auto p-6 bg-slate-900 border border-teal-500/40 rounded-3xl space-y-4 text-center">
              <div className="w-12 h-12 bg-teal-500 text-slate-950 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                <Wifi className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-white">
                Port Waikato Community WiFi Pass
              </h3>
              <p className="text-xs text-slate-400">
                Connect your phone or laptop to <strong className="text-teal-300">SovereignISP_SunsetBeach_Free</strong> at the beach carpark, wharf, or woolshed.
              </p>

              {/* Voucher Code Box */}
              <div className="p-4 bg-slate-950 rounded-2xl border-2 border-dashed border-teal-400 font-mono text-center space-y-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest">Active Community Passcode</span>
                <p className="text-xl font-extrabold text-teal-300 tracking-wider select-all">{voucherCode}</p>
                <span className="text-[10px] text-emerald-400">Zero corporate tracking • Local mesh encrypted</span>
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(voucherCode);
                    alert('Passcode copied to clipboard! Connect to SovereignISP WiFi SSID.');
                  }}
                  className="px-5 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-colors"
                >
                  Copy WiFi Passcode
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
