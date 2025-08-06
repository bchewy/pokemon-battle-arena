// Epic Audio Manager System
const audioManager = {
    bgmVolume: 0.7, // Higher default volume
    sfxVolume: 0.8,
    currentBGM: [],
    currentBGMMaster: null,
    audioContext: null,
    
    // Epic layered sound configurations
    sounds: {
        // Epic Background Music - Melodic and prominent soundscapes
        bgm: {
            forest: {
                layers: [
                    { frequency: 220, type: 'triangle', volume: 0.6, detune: 0 }, // A3 - Main melody
                    { frequency: 164.81, type: 'sine', volume: 0.5, detune: -8 }, // E3 - Harmony
                    { frequency: 329.63, type: 'triangle', volume: 0.4, detune: 5 }, // E4 - Upper harmony
                    { frequency: 277.18, type: 'sine', volume: 0.3, detune: -3 }, // C#4 - Color tone
                    { frequency: 130.81, type: 'triangle', volume: 0.4, detune: 0 } // C3 - Bass
                ],
                ambience: { type: 'forest', filterFreq: 1200 }
            },
            beach: {
                layers: [
                    { frequency: 261.63, type: 'sine', volume: 0.7, detune: 0 }, // C4 - Bright melody
                    { frequency: 196, type: 'triangle', volume: 0.6, detune: -5 }, // G3 - Perfect fifth
                    { frequency: 329.63, type: 'sine', volume: 0.5, detune: 3 }, // E4 - Major third
                    { frequency: 523.25, type: 'triangle', volume: 0.3, detune: -2 }, // C5 - Octave
                    { frequency: 130.81, type: 'sine', volume: 0.4, detune: 0 } // C3 - Bass root
                ],
                ambience: { type: 'beach', filterFreq: 1500 }
            },
            city: {
                layers: [
                    { frequency: 174.61, type: 'square', volume: 0.7, detune: 0 }, // F3 - Electronic lead
                    { frequency: 116.54, type: 'sawtooth', volume: 0.6, detune: -6 }, // Bb2 - Bass synth
                    { frequency: 220, type: 'square', volume: 0.5, detune: 4 }, // A3 - Mid harmony
                    { frequency: 293.66, type: 'triangle', volume: 0.4, detune: -3 }, // D4 - Upper voice
                    { frequency: 349.23, type: 'square', volume: 0.3, detune: 2 } // F4 - Octave lead
                ],
                ambience: { type: 'city', filterFreq: 800 }
            },
            ocean: {
                layers: [
                    { frequency: 146.83, type: 'sine', volume: 0.8, detune: 0 }, // D3 - Deep ocean melody
                    { frequency: 98, type: 'triangle', volume: 0.7, detune: -4 }, // G2 - Root bass
                    { frequency: 220, type: 'sine', volume: 0.6, detune: 2 }, // A3 - Fifth
                    { frequency: 293.66, type: 'triangle', volume: 0.4, detune: -1 }, // D4 - Octave
                    { frequency: 73.42, type: 'sine', volume: 0.5, detune: 0 } // D2 - Sub bass
                ],
                ambience: { type: 'ocean', filterFreq: 900 }
            },
            mountain: {
                layers: [
                    { frequency: 196, type: 'triangle', volume: 0.8, detune: 0 }, // G3 - Majestic melody
                    { frequency: 146.83, type: 'sine', volume: 0.7, detune: -5 }, // D3 - Perfect fourth
                    { frequency: 246.94, type: 'triangle', volume: 0.6, detune: 3 }, // B3 - Major third
                    { frequency: 392, type: 'sine', volume: 0.4, detune: -2 }, // G4 - Octave
                    { frequency: 98, type: 'triangle', volume: 0.6, detune: 0 } // G2 - Bass root
                ],
                ambience: { type: 'mountain', filterFreq: 700 }
            },
            cave: {
                layers: [
                    { frequency: 110, type: 'sawtooth', volume: 0.9, detune: 0 }, // A2 - Mysterious lead
                    { frequency: 73.42, type: 'triangle', volume: 0.8, detune: -7 }, // D2 - Dark bass
                    { frequency: 164.81, type: 'sawtooth', volume: 0.6, detune: 5 }, // E3 - Eerie harmony
                    { frequency: 220, type: 'triangle', volume: 0.5, detune: -3 }, // A3 - Octave
                    { frequency: 55, type: 'sawtooth', volume: 0.7, detune: 0 } // A1 - Deep sub-bass
                ],
                ambience: { type: 'cave', filterFreq: 400 }
            }
        },
        
        // Epic Move Type Sound Effects - Multi-layered impacts
        moves: {
            electric: {
                layers: [
                    { frequency: 1200, type: 'square', duration: 0.1, volume: 0.8, envelope: 'sharp' },
                    { frequency: 800, type: 'sawtooth', duration: 0.15, volume: 0.6, envelope: 'medium', delay: 0.05 },
                    { frequency: 2400, type: 'square', duration: 0.08, volume: 0.4, envelope: 'sharp', delay: 0.1 },
                    { frequency: 600, type: 'triangle', duration: 0.2, volume: 0.3, envelope: 'long', delay: 0.15 }
                ],
                noise: { duration: 0.3, volume: 0.2, filter: 'highpass' }
            },
            fire: {
                layers: [
                    { frequency: 200, type: 'sawtooth', duration: 0.4, volume: 0.8, envelope: 'medium' },
                    { frequency: 400, type: 'triangle', duration: 0.5, volume: 0.6, envelope: 'long', delay: 0.1 },
                    { frequency: 100, type: 'square', duration: 0.3, volume: 0.7, envelope: 'medium', delay: 0.05 },
                    { frequency: 800, type: 'sawtooth', duration: 0.2, volume: 0.4, envelope: 'sharp', delay: 0.2 }
                ],
                noise: { duration: 0.6, volume: 0.3, filter: 'bandpass' }
            },
            water: {
                layers: [
                    { frequency: 150, type: 'sine', duration: 0.6, volume: 0.9, envelope: 'long' },
                    { frequency: 300, type: 'triangle', duration: 0.4, volume: 0.6, envelope: 'medium', delay: 0.1 },
                    { frequency: 75, type: 'sine', duration: 0.8, volume: 0.5, envelope: 'long', delay: 0.05 },
                    { frequency: 600, type: 'sine', duration: 0.3, volume: 0.3, envelope: 'medium', delay: 0.3 }
                ],
                noise: { duration: 0.5, volume: 0.15, filter: 'lowpass' }
            },
            psychic: {
                layers: [
                    { frequency: 880, type: 'sine', duration: 0.5, volume: 0.7, envelope: 'long' },
                    { frequency: 1320, type: 'triangle', duration: 0.4, volume: 0.5, envelope: 'medium', delay: 0.1 },
                    { frequency: 1760, type: 'sine', duration: 0.3, volume: 0.4, envelope: 'sharp', delay: 0.2 },
                    { frequency: 440, type: 'triangle', duration: 0.6, volume: 0.3, envelope: 'long', delay: 0.15 }
                ],
                noise: { duration: 0.4, volume: 0.1, filter: 'highpass' }
            },
            dragon: {
                layers: [
                    { frequency: 110, type: 'sawtooth', duration: 0.8, volume: 1.0, envelope: 'long' },
                    { frequency: 220, type: 'triangle', duration: 0.6, volume: 0.8, envelope: 'medium', delay: 0.1 },
                    { frequency: 55, type: 'square', duration: 1.0, volume: 0.6, envelope: 'long', delay: 0.05 },
                    { frequency: 440, type: 'sawtooth', duration: 0.4, volume: 0.4, envelope: 'sharp', delay: 0.3 }
                ],
                noise: { duration: 0.8, volume: 0.25, filter: 'lowpass' }
            },
            // Add other types with similar epic layering...
            normal: {
                layers: [
                    { frequency: 300, type: 'triangle', duration: 0.3, volume: 0.7, envelope: 'medium' },
                    { frequency: 600, type: 'sine', duration: 0.2, volume: 0.5, envelope: 'sharp', delay: 0.05 },
                    { frequency: 150, type: 'square', duration: 0.4, volume: 0.4, envelope: 'medium', delay: 0.1 }
                ],
                noise: { duration: 0.2, volume: 0.1, filter: 'bandpass' }
            }
        },
        
        // Epic Impact Effects - Layered destruction sounds
        impacts: {
            hit_light: {
                layers: [
                    { frequency: 400, type: 'square', duration: 0.15, volume: 0.6, envelope: 'sharp' },
                    { frequency: 200, type: 'triangle', duration: 0.1, volume: 0.4, envelope: 'sharp', delay: 0.02 }
                ],
                noise: { duration: 0.1, volume: 0.2, filter: 'highpass' }
            },
            hit_medium: {
                layers: [
                    { frequency: 250, type: 'square', duration: 0.25, volume: 0.8, envelope: 'medium' },
                    { frequency: 500, type: 'sawtooth', duration: 0.15, volume: 0.6, envelope: 'sharp', delay: 0.03 },
                    { frequency: 125, type: 'triangle', duration: 0.2, volume: 0.5, envelope: 'medium', delay: 0.05 }
                ],
                noise: { duration: 0.2, volume: 0.3, filter: 'bandpass' }
            },
            hit_heavy: {
                layers: [
                    { frequency: 100, type: 'square', duration: 0.4, volume: 1.0, envelope: 'medium' },
                    { frequency: 200, type: 'sawtooth', duration: 0.3, volume: 0.8, envelope: 'medium', delay: 0.05 },
                    { frequency: 50, type: 'triangle', duration: 0.5, volume: 0.6, envelope: 'long', delay: 0.1 },
                    { frequency: 400, type: 'square', duration: 0.2, volume: 0.4, envelope: 'sharp', delay: 0.15 }
                ],
                noise: { duration: 0.4, volume: 0.4, filter: 'lowpass' }
            },
            critical: {
                layers: [
                    { frequency: 1200, type: 'square', duration: 0.3, volume: 1.0, envelope: 'sharp' },
                    { frequency: 600, type: 'sawtooth', duration: 0.4, volume: 0.9, envelope: 'medium', delay: 0.05 },
                    { frequency: 300, type: 'triangle', duration: 0.5, volume: 0.7, envelope: 'medium', delay: 0.1 },
                    { frequency: 2400, type: 'square', duration: 0.2, volume: 0.6, envelope: 'sharp', delay: 0.15 },
                    { frequency: 150, type: 'sawtooth', duration: 0.6, volume: 0.5, envelope: 'long', delay: 0.2 }
                ],
                noise: { duration: 0.5, volume: 0.5, filter: 'bandpass' }
            }
        },
        
        // Epic UI and System Sounds
        ui: {
            button_hover: {
                layers: [
                    { frequency: 600, type: 'sine', duration: 0.1, volume: 0.3, envelope: 'sharp' }
                ]
            },
            button_click: {
                layers: [
                    { frequency: 800, type: 'triangle', duration: 0.15, volume: 0.6, envelope: 'medium' },
                    { frequency: 400, type: 'sine', duration: 0.1, volume: 0.4, envelope: 'sharp', delay: 0.02 }
                ]
            },
            menu_open: {
                layers: [
                    { frequency: 400, type: 'triangle', duration: 0.3, volume: 0.7, envelope: 'long' },
                    { frequency: 800, type: 'sine', duration: 0.2, volume: 0.5, envelope: 'medium', delay: 0.1 },
                    { frequency: 1200, type: 'triangle', duration: 0.15, volume: 0.3, envelope: 'sharp', delay: 0.15 }
                ]
            },
            menu_close: {
                layers: [
                    { frequency: 800, type: 'triangle', duration: 0.3, volume: 0.7, envelope: 'long' },
                    { frequency: 400, type: 'sine', duration: 0.2, volume: 0.5, envelope: 'medium', delay: 0.1 },
                    { frequency: 200, type: 'triangle', duration: 0.15, volume: 0.3, envelope: 'sharp', delay: 0.15 }
                ]
            },
            heal: {
                layers: [
                    { frequency: 523, type: 'sine', duration: 0.3, volume: 0.6, envelope: 'medium' }, // C5
                    { frequency: 659, type: 'triangle', duration: 0.25, volume: 0.5, envelope: 'medium', delay: 0.1 }, // E5
                    { frequency: 784, type: 'sine', duration: 0.2, volume: 0.4, envelope: 'long', delay: 0.2 }, // G5
                    { frequency: 1047, type: 'triangle', duration: 0.15, volume: 0.3, envelope: 'sharp', delay: 0.3 } // C6
                ]
            },
            mega_evolution: {
                layers: [
                    { frequency: 220, type: 'sawtooth', duration: 1.5, volume: 0.8, envelope: 'long' }, // A3
                    { frequency: 440, type: 'triangle', duration: 1.2, volume: 0.7, envelope: 'long', delay: 0.2 }, // A4
                    { frequency: 880, type: 'sine', duration: 1.0, volume: 0.6, envelope: 'long', delay: 0.4 }, // A5
                    { frequency: 1760, type: 'triangle', duration: 0.8, volume: 0.5, envelope: 'medium', delay: 0.6 }, // A6
                    { frequency: 3520, type: 'sine', duration: 0.6, volume: 0.4, envelope: 'sharp', delay: 0.8 } // A7
                ],
                noise: { duration: 1.0, volume: 0.2, filter: 'highpass' }
            },
            victory: {
                layers: [
                    { frequency: 523, type: 'triangle', duration: 0.5, volume: 0.8, envelope: 'long' }, // C5
                    { frequency: 659, type: 'sine', duration: 0.4, volume: 0.7, envelope: 'long', delay: 0.3 }, // E5
                    { frequency: 784, type: 'triangle', duration: 0.35, volume: 0.6, envelope: 'long', delay: 0.6 }, // G5
                    { frequency: 1047, type: 'sine', duration: 0.8, volume: 0.9, envelope: 'long', delay: 0.9 }, // C6
                    { frequency: 1319, type: 'triangle', duration: 0.6, volume: 0.7, envelope: 'long', delay: 1.2 }, // E6
                    { frequency: 1568, type: 'sine', duration: 1.0, volume: 0.8, envelope: 'long', delay: 1.5 } // G6
                ]
            },
            defeat: {
                layers: [
                    { frequency: 523, type: 'triangle', duration: 0.8, volume: 0.7, envelope: 'long' }, // C5
                    { frequency: 466, type: 'sine', duration: 0.7, volume: 0.6, envelope: 'long', delay: 0.4 }, // Bb4
                    { frequency: 415, type: 'triangle', duration: 0.6, volume: 0.5, envelope: 'long', delay: 0.8 }, // Ab4
                    { frequency: 349, type: 'sine', duration: 0.9, volume: 0.6, envelope: 'long', delay: 1.2 }, // F4
                    { frequency: 294, type: 'triangle', duration: 1.0, volume: 0.4, envelope: 'long', delay: 1.6 } // D4
                ]
            },
            card_open: {
                layers: [
                    { frequency: 800, type: 'triangle', duration: 0.6, volume: 0.8, envelope: 'long' }, // Pack opening sound
                    { frequency: 1200, type: 'sine', duration: 0.4, volume: 0.6, envelope: 'medium', delay: 0.1 },
                    { frequency: 1600, type: 'triangle', duration: 0.3, volume: 0.5, envelope: 'sharp', delay: 0.2 },
                    { frequency: 400, type: 'sine', duration: 0.8, volume: 0.4, envelope: 'long', delay: 0.3 } // Deep pack sound
                ],
                noise: { duration: 0.4, volume: 0.3, filter: 'highpass' }
            },
            card_flip: {
                layers: [
                    { frequency: 600, type: 'triangle', duration: 0.3, volume: 0.7, envelope: 'sharp' }, // Card flip
                    { frequency: 900, type: 'sine', duration: 0.25, volume: 0.5, envelope: 'medium', delay: 0.05 },
                    { frequency: 1200, type: 'triangle', duration: 0.2, volume: 0.4, envelope: 'sharp', delay: 0.1 }
                ]
            }
        }
    },
    
    // Initialize epic audio system
    init() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            console.log('Epic audio system initialized');
        } catch (e) {
            console.warn('Web Audio API not supported:', e);
        }
    },
    
    // Play epic layered sounds
    playSound(category, soundName, volume = null) {
        if (!this.audioContext) return;
        
        const soundData = this.sounds[category]?.[soundName];
        if (!soundData) return;
        
        const actualVolume = volume !== null ? volume : (category === 'bgm' ? this.bgmVolume : this.sfxVolume);
        
        if (category === 'bgm') {
            this.playEpicBackgroundMusic(soundData, actualVolume);
        } else {
            this.playEpicSoundEffect(soundData, actualVolume);
        }
    },
    
    // Play epic multi-layered background music with better volume and looping
    playEpicBackgroundMusic(soundData, volume) {
        this.stopBGM();
        this.currentBGM = [];
        
        // Create master gain node for overall BGM volume control
        const masterGain = this.audioContext.createGain();
        masterGain.connect(this.audioContext.destination);
        masterGain.gain.setValueAtTime(volume * 1.2, this.audioContext.currentTime); // Much louder base volume
        
        // Create multiple oscillator layers for rich harmonic content
        soundData.layers.forEach((layer, index) => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            const filter = this.audioContext.createBiquadFilter();
            const lfoOsc = this.audioContext.createOscillator(); // Low frequency oscillator for modulation
            const lfoGain = this.audioContext.createGain();
            
            // Set up modulation for dynamic movement
            lfoOsc.frequency.setValueAtTime(0.15 + (index * 0.08), this.audioContext.currentTime);
            lfoOsc.type = 'triangle'; // Triangle for smoother modulation
            lfoGain.gain.setValueAtTime(5, this.audioContext.currentTime);
            
            lfoOsc.connect(lfoGain);
            lfoGain.connect(oscillator.frequency);
            
            // Main audio chain through master gain
            oscillator.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(masterGain);
            
            // Configure each layer
            oscillator.type = layer.type;
            oscillator.frequency.setValueAtTime(layer.frequency, this.audioContext.currentTime);
            oscillator.detune.setValueAtTime(layer.detune, this.audioContext.currentTime);
            
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(soundData.ambience.filterFreq * 1.5, this.audioContext.currentTime); // Higher cutoff for clarity
            filter.Q.setValueAtTime(0.8, this.audioContext.currentTime); // Lower Q for smoother sound
            
            // Volume envelope with faster fade-in and higher volume
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(layer.volume * 1.2, this.audioContext.currentTime + 0.5 + (index * 0.2));
            
            oscillator.start();
            lfoOsc.start();
            
            this.currentBGM.push({ oscillator, gainNode, lfoOsc, masterGain });
        });
        
        // Store master gain for volume updates
        this.currentBGMMaster = masterGain;
    },
    
    // Play epic layered sound effects
    playEpicSoundEffect(soundData, volume) {
        // Play each layer with timing and envelope
        soundData.layers.forEach(layer => {
            const startTime = this.audioContext.currentTime + (layer.delay || 0);
            this.createEpicTone(layer, volume, startTime);
        });
        
        // Add noise layer for realism
        if (soundData.noise) {
            this.createNoiseLayer(soundData.noise, volume);
        }
    },
    
    // Create epic individual tones with advanced envelopes
    createEpicTone(layer, volume, startTime) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        const compressor = this.audioContext.createDynamicsCompressor();
        
        // Audio chain with compression for punch
        oscillator.connect(filter);
        filter.connect(compressor);
        compressor.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        // Configure oscillator
        oscillator.type = layer.type;
        oscillator.frequency.setValueAtTime(layer.frequency, startTime);
        
        // Configure filter for character
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(layer.frequency * 2, startTime);
        filter.Q.setValueAtTime(2, startTime);
        
        // Configure compressor for impact
        compressor.threshold.setValueAtTime(-24, startTime);
        compressor.knee.setValueAtTime(30, startTime);
        compressor.ratio.setValueAtTime(12, startTime);
        compressor.attack.setValueAtTime(0.003, startTime);
        compressor.release.setValueAtTime(0.25, startTime);
        
        // Epic envelope shapes
        const finalVolume = layer.volume * volume;
        
        switch(layer.envelope) {
            case 'sharp':
                gainNode.gain.setValueAtTime(0, startTime);
                gainNode.gain.linearRampToValueAtTime(finalVolume, startTime + 0.005);
                gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + layer.duration);
                break;
            case 'medium':
                gainNode.gain.setValueAtTime(0, startTime);
                gainNode.gain.linearRampToValueAtTime(finalVolume, startTime + 0.02);
                gainNode.gain.linearRampToValueAtTime(finalVolume * 0.7, startTime + layer.duration * 0.3);
                gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + layer.duration);
                break;
            case 'long':
                gainNode.gain.setValueAtTime(0, startTime);
                gainNode.gain.linearRampToValueAtTime(finalVolume, startTime + 0.05);
                gainNode.gain.linearRampToValueAtTime(finalVolume * 0.8, startTime + layer.duration * 0.7);
                gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + layer.duration);
                break;
        }
        
        oscillator.start(startTime);
        oscillator.stop(startTime + layer.duration);
    },
    
    // Create noise layer for realism (explosion, crackling, etc.)
    createNoiseLayer(noiseData, volume) {
        const bufferSize = this.audioContext.sampleRate * noiseData.duration;
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        // Generate white noise
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const source = this.audioContext.createBufferSource();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        source.buffer = buffer;
        source.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        // Configure noise filtering
        switch(noiseData.filter) {
            case 'highpass':
                filter.type = 'highpass';
                filter.frequency.setValueAtTime(1000, this.audioContext.currentTime);
                break;
            case 'lowpass':
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(500, this.audioContext.currentTime);
                break;
            case 'bandpass':
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(800, this.audioContext.currentTime);
                filter.Q.setValueAtTime(3, this.audioContext.currentTime);
                break;
        }
        
        // Volume envelope for noise
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(noiseData.volume * volume, this.audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + noiseData.duration);
        
        source.start();
    },
    
    // Stop epic background music
    stopBGM() {
        this.currentBGM.forEach(layer => {
            if (layer.oscillator) layer.oscillator.stop();
            if (layer.lfoOsc) layer.lfoOsc.stop();
        });
        this.currentBGM = [];
        this.currentBGMMaster = null;
    },
    
    // Set volumes with real-time updates
    setBGMVolume(volume) {
        this.bgmVolume = Math.max(0, Math.min(1, volume));
        // Update current playing BGM volume in real-time
        if (this.currentBGMMaster) {
            this.currentBGMMaster.gain.setValueAtTime(this.bgmVolume * 1.2, this.audioContext.currentTime);
        }
    },
    
    setSFXVolume(volume) {
        this.sfxVolume = Math.max(0, Math.min(1, volume));
    },
    
    // Restart current BGM (useful for fixing audio context issues)
    restartBGM() {
        if (gameState.currentLocation && gameState.currentLocation.background) {
            this.playSound('bgm', gameState.currentLocation.background);
        }
    },
    
    // Card unboxing sound effects
    playCardOpenSound() {
        this.playSound('ui', 'card_open');
    },
    
    playCardFlipSound() {
        this.playSound('ui', 'card_flip');
    }
};

// Pokemon team data
const gameState = {
    playerTeam: [],
    enemyTeam: [],
    currentPlayerPokemon: 0,
    currentEnemyPokemon: 0,
    battleInProgress: false,
    potionCount: 3,
    megaEvolutionUsed: false,
    playerMegaStone: null, // Will be randomly assigned at battle start
    storyMode: true,
    currentScene: 'intro',
    rivalName: 'Blue',
    playerName: 'Ash',
    battleCount: 0,
    storyTimeouts: [] // For managing story sequence timeouts
};

// Story and dialogue system
const storyData = {
    rivals: ['Blue', 'Gary', 'Silver', 'Brendan', 'Lucas'],
    locations: [
        { name: 'Viridian Forest', background: 'forest' },
        { name: 'Cerulean Beach', background: 'beach' },
        { name: 'Saffron City', background: 'city' },
        { name: 'Route 19 Waters', background: 'ocean' },
        { name: 'Mt. Silver Peak', background: 'mountain' },
        { name: 'Victory Road', background: 'cave' }
    ],
    
    // Opening stories
    introScenes: [
        "The sun rises over Pallet Town as you begin your Pokemon journey...",
        "Professor Oak has entrusted you with a Pokemon and a Pokedex...", 
        "Your rival challenges you to prove who's the better trainer...",
        "Deep in the wild, a legendary encounter awaits..."
    ],
    
    // Battle start narratives
    battleIntros: [
        "challenges you to a Pokemon battle!",
        "blocks your path with a confident smirk!",
        "sends out their Pokemon with determination!",
        "wants to battle! There's fire in their eyes!"
    ],
    
    // Victory narratives
    victoryStories: [
        "Your strategic prowess has proven superior!",
        "The bond with your Pokemon led you to victory!",
        "Your rival nods with grudging respect...",
        "You've grown stronger through this battle!"
    ],
    
    // Defeat narratives
    defeatStories: [
        "Your rival celebrates their hard-earned victory.",
        "This loss will make you stronger for next time.",
        "Your Pokemon fought valiantly despite the defeat.",
        "Every trainer faces setbacks on their journey..."
    ],
    
    // Action descriptions
    moveNarratives: {
        electric: [
            "crackles with electric energy!",
            "channels the power of lightning!", 
            "sparks fly as electricity surges forward!"
        ],
        fire: [
            "roars with blazing fury!",
            "unleashes scorching flames!",
            "burns with intense heat!"
        ],
        water: [
            "summons torrential waters!",
            "crashes forward like a tidal wave!",
            "flows with aquatic power!"
        ],
        grass: [
            "channels the power of nature!",
            "blooms with natural energy!",
            "calls upon the forest's strength!"
        ],
        psychic: [
            "focuses mystical psychic power!",
            "bends reality with mental force!",
            "unleashes mind-bending energy!"
        ]
    }
};

// Popular Pokemon with their types and moves
const pokemonDatabase = [
    { id: 25, name: 'Pikachu', type: ['electric'], baseHp: 80 },
    { id: 6, name: 'Charizard', type: ['fire', 'flying'], baseHp: 120, megaStone: 'Charizardite X', megaForm: 'mega-x' },
    { id: 9, name: 'Blastoise', type: ['water'], baseHp: 120, megaStone: 'Blastoisinite', megaForm: 'mega' },
    { id: 3, name: 'Venusaur', type: ['grass', 'poison'], baseHp: 120, megaStone: 'Venusaurite', megaForm: 'mega' },
    { id: 94, name: 'Gengar', type: ['ghost', 'poison'], baseHp: 90, megaStone: 'Gengarite', megaForm: 'mega' },
    { id: 149, name: 'Dragonite', type: ['dragon', 'flying'], baseHp: 130 },
    { id: 150, name: 'Mewtwo', type: ['psychic'], baseHp: 140, megaStone: 'Mewtwonite X', megaForm: 'mega-x' },
    { id: 143, name: 'Snorlax', type: ['normal'], baseHp: 150 },
    { id: 130, name: 'Gyarados', type: ['water', 'flying'], baseHp: 125, megaStone: 'Gyaradosite', megaForm: 'mega' },
    { id: 131, name: 'Lapras', type: ['water', 'ice'], baseHp: 130 },
    { id: 65, name: 'Alakazam', type: ['psychic'], baseHp: 85, megaStone: 'Alakazite', megaForm: 'mega' },
    { id: 68, name: 'Machamp', type: ['fighting'], baseHp: 120 },
    { id: 59, name: 'Arcanine', type: ['fire'], baseHp: 120 },
    { id: 134, name: 'Vaporeon', type: ['water'], baseHp: 130 },
    { id: 135, name: 'Jolteon', type: ['electric'], baseHp: 95 },
    { id: 136, name: 'Flareon', type: ['fire'], baseHp: 95 },
    { id: 196, name: 'Espeon', type: ['psychic'], baseHp: 95 },
    { id: 197, name: 'Umbreon', type: ['dark'], baseHp: 110 },
    { id: 448, name: 'Lucario', type: ['fighting', 'steel'], baseHp: 100, megaStone: 'Lucarionite', megaForm: 'mega' },
    { id: 445, name: 'Garchomp', type: ['dragon', 'ground'], baseHp: 130, megaStone: 'Garchompite', megaForm: 'mega' }
];

// Mega Stones and their effects
const megaStones = [
    'Charizardite X', 'Blastoisinite', 'Venusaurite', 'Gengarite', 
    'Mewtwonite X', 'Gyaradosite', 'Alakazite', 'Lucarionite', 'Garchompite'
];

// Mega Evolution data with correct forms
const megaEvolutions = {
    6: { name: 'Mega Charizard X', type: ['fire', 'dragon'], hpBoost: 30, powerBoost: 1.5, requiredStone: 'Charizardite X' },
    9: { name: 'Mega Blastoise', type: ['water'], hpBoost: 30, powerBoost: 1.5, requiredStone: 'Blastoisinite' },
    3: { name: 'Mega Venusaur', type: ['grass', 'poison'], hpBoost: 30, powerBoost: 1.5, requiredStone: 'Venusaurite' },
    94: { name: 'Mega Gengar', type: ['ghost', 'poison'], hpBoost: 20, powerBoost: 1.6, requiredStone: 'Gengarite' },
    150: { name: 'Mega Mewtwo X', type: ['psychic', 'fighting'], hpBoost: 40, powerBoost: 1.6, requiredStone: 'Mewtwonite X' },
    130: { name: 'Mega Gyarados', type: ['water', 'dark'], hpBoost: 25, powerBoost: 1.5, requiredStone: 'Gyaradosite' },
    65: { name: 'Mega Alakazam', type: ['psychic'], hpBoost: 15, powerBoost: 1.7, requiredStone: 'Alakazite' },
    448: { name: 'Mega Lucario', type: ['fighting', 'steel'], hpBoost: 20, powerBoost: 1.6, requiredStone: 'Lucarionite' },
    445: { name: 'Mega Garchomp', type: ['dragon', 'ground'], hpBoost: 30, powerBoost: 1.5, requiredStone: 'Garchompite' }
};

// Move database
const moveDatabase = {
    electric: [
        { name: 'Thunderbolt', power: 25, type: 'electric', pp: 15 },
        { name: 'Thunder Shock', power: 15, type: 'electric', pp: 30 },
        { name: 'Thunder', power: 35, type: 'electric', pp: 5 }
    ],
    fire: [
        { name: 'Flamethrower', power: 25, type: 'fire', pp: 15 },
        { name: 'Fire Blast', power: 35, type: 'fire', pp: 5 },
        { name: 'Ember', power: 15, type: 'fire', pp: 25 }
    ],
    water: [
        { name: 'Surf', power: 25, type: 'water', pp: 15 },
        { name: 'Hydro Pump', power: 35, type: 'water', pp: 5 },
        { name: 'Water Gun', power: 15, type: 'water', pp: 25 }
    ],
    grass: [
        { name: 'Solar Beam', power: 35, type: 'grass', pp: 10 },
        { name: 'Razor Leaf', power: 20, type: 'grass', pp: 25 },
        { name: 'Vine Whip', power: 15, type: 'grass', pp: 25 }
    ],
    psychic: [
        { name: 'Psychic', power: 25, type: 'psychic', pp: 10 },
        { name: 'Psybeam', power: 20, type: 'psychic', pp: 20 },
        { name: 'Confusion', power: 15, type: 'psychic', pp: 25 }
    ],
    dragon: [
        { name: 'Dragon Claw', power: 25, type: 'dragon', pp: 15 },
        { name: 'Dragon Pulse', power: 25, type: 'dragon', pp: 10 },
        { name: 'Outrage', power: 35, type: 'dragon', pp: 10 }
    ],
    normal: [
        { name: 'Hyper Beam', power: 40, type: 'normal', pp: 5 },
        { name: 'Body Slam', power: 25, type: 'normal', pp: 15 },
        { name: 'Tackle', power: 15, type: 'normal', pp: 35 }
    ],
    fighting: [
        { name: 'Close Combat', power: 35, type: 'fighting', pp: 5 },
        { name: 'Brick Break', power: 25, type: 'fighting', pp: 15 },
        { name: 'Low Kick', power: 20, type: 'fighting', pp: 20 }
    ],
    flying: [
        { name: 'Hurricane', power: 30, type: 'flying', pp: 10 },
        { name: 'Air Slash', power: 25, type: 'flying', pp: 15 },
        { name: 'Wing Attack', power: 20, type: 'flying', pp: 35 }
    ],
    ghost: [
        { name: 'Shadow Ball', power: 25, type: 'ghost', pp: 15 },
        { name: 'Night Shade', power: 20, type: 'ghost', pp: 15 },
        { name: 'Lick', power: 10, type: 'ghost', pp: 30 }
    ],
    poison: [
        { name: 'Sludge Bomb', power: 25, type: 'poison', pp: 10 },
        { name: 'Poison Jab', power: 20, type: 'poison', pp: 20 },
        { name: 'Acid', power: 15, type: 'poison', pp: 30 }
    ],
    ice: [
        { name: 'Ice Beam', power: 25, type: 'ice', pp: 10 },
        { name: 'Blizzard', power: 35, type: 'ice', pp: 5 },
        { name: 'Ice Shard', power: 15, type: 'ice', pp: 30 }
    ],
    ground: [
        { name: 'Earthquake', power: 30, type: 'ground', pp: 10 },
        { name: 'Dig', power: 25, type: 'ground', pp: 10 },
        { name: 'Mud Shot', power: 15, type: 'ground', pp: 15 }
    ],
    steel: [
        { name: 'Iron Tail', power: 25, type: 'steel', pp: 15 },
        { name: 'Metal Claw', power: 20, type: 'steel', pp: 35 },
        { name: 'Flash Cannon', power: 25, type: 'steel', pp: 10 }
    ],
    dark: [
        { name: 'Dark Pulse', power: 25, type: 'dark', pp: 15 },
        { name: 'Crunch', power: 25, type: 'dark', pp: 15 },
        { name: 'Bite', power: 20, type: 'dark', pp: 25 }
    ]
};

// Type effectiveness chart
const typeChart = {
    normal: { strong: [], weak: ['fighting'], immune: ['ghost'] },
    fighting: { strong: ['normal', 'rock', 'steel', 'ice', 'dark'], weak: ['flying', 'psychic', 'fairy'], immune: [] },
    flying: { strong: ['fighting', 'bug', 'grass'], weak: ['rock', 'electric', 'ice'], immune: ['ground'] },
    poison: { strong: ['grass', 'fairy'], weak: ['poison', 'ground', 'rock', 'ghost'], immune: [] },
    ground: { strong: ['poison', 'rock', 'steel', 'fire', 'electric'], weak: ['water', 'grass', 'ice'], immune: ['electric'] },
    rock: { strong: ['flying', 'bug', 'fire', 'ice'], weak: ['fighting', 'ground', 'steel', 'water', 'grass'], immune: [] },
    bug: { strong: ['grass', 'psychic', 'dark'], weak: ['fighting', 'flying', 'poison', 'ghost', 'steel', 'fire', 'fairy'], immune: [] },
    ghost: { strong: ['ghost', 'psychic'], weak: ['ghost', 'dark'], immune: ['normal', 'fighting'] },
    steel: { strong: ['rock', 'ice', 'fairy'], weak: ['fighting', 'ground', 'fire'], immune: ['poison'] },
    fire: { strong: ['bug', 'steel', 'grass', 'ice'], weak: ['rock', 'fire', 'water', 'dragon'], immune: [] },
    water: { strong: ['ground', 'rock', 'fire'], weak: ['water', 'grass', 'dragon'], immune: [] },
    grass: { strong: ['ground', 'rock', 'water'], weak: ['flying', 'poison', 'bug', 'steel', 'fire', 'grass', 'dragon'], immune: [] },
    electric: { strong: ['flying', 'water'], weak: ['ground', 'grass', 'electric', 'dragon'], immune: [] },
    psychic: { strong: ['fighting', 'poison'], weak: ['steel', 'psychic', 'dark'], immune: [] },
    ice: { strong: ['flying', 'ground', 'grass', 'dragon'], weak: ['steel', 'fire', 'water', 'ice'], immune: [] },
    dragon: { strong: ['dragon'], weak: ['steel', 'fairy'], immune: [] },
    dark: { strong: ['ghost', 'psychic'], weak: ['fighting', 'dark', 'fairy'], immune: ['psychic'] },
    fairy: { strong: ['fighting', 'dragon', 'dark'], weak: ['poison', 'steel', 'fire'], immune: ['dragon'] }
};

// Initialize game with card unboxing
async function initGame() {
    // Skip straight to unboxing if we already have a team
    if (cardSystem.unboxedPokemon.length > 0) {
        await initBattleAfterUnboxing();
        return;
    }
    
    showLoadingScreen(true);
    
    // Short delay then show unboxing screen
    setTimeout(() => {
        showUnboxingScreen();
    }, 1000);
}

// Initialize battle after card unboxing
async function initBattleAfterUnboxing() {
    showLoadingScreen(true);
    
    try {
        // Generate rival name and set up story
        gameState.rivalName = storyData.rivals[Math.floor(Math.random() * storyData.rivals.length)];
        gameState.battleCount++;
        
        // Create enemy team (player team is already set from unboxing)
        await createEnemyTeam();
        
        // Assign random mega stone to player
        assignRandomMegaStone();
        
        // Set random battle background
        setBattleBackground();
        
        // Update UI
        updateTeamDisplay();
        updateBattleField();
        updateMoveButtons();
        
        // Start with story introduction
        playIntroStory();
        
        // Try enemy mega evolution after battle starts
        setTimeout(() => {
            tryEnemyMegaEvolution();
        }, 8000);
    } catch (error) {
        console.error('Error initializing game:', error);
        showMessage('Error loading Pokemon data. Using fallback sprites.');
        // Use fallback if API fails
        createTeamsWithFallback();
    } finally {
        showLoadingScreen(false);
    }
}

// Create enemy team only (player team comes from unboxing)
async function createEnemyTeam() {
    // Shuffle and select Pokemon for enemy
    const shuffled = [...pokemonDatabase].sort(() => Math.random() - 0.5);
    const enemyPokemonData = shuffled.slice(0, 3);
    
    // Create enemy team
    gameState.enemyTeam = await Promise.all(enemyPokemonData.map(async (data) => {
        const pokemon = await createPokemon(data);
        return pokemon;
    }));
}

// Create teams with random Pokemon (fallback for existing functionality)
async function createTeams() {
    // Shuffle and select Pokemon
    const shuffled = [...pokemonDatabase].sort(() => Math.random() - 0.5);
    const playerPokemonData = shuffled.slice(0, 3);
    const enemyPokemonData = shuffled.slice(3, 6);
    
    // Create player team
    gameState.playerTeam = await Promise.all(playerPokemonData.map(async (data) => {
        const pokemon = await createPokemon(data);
        return pokemon;
    }));
    
    // Create enemy team
    gameState.enemyTeam = await Promise.all(enemyPokemonData.map(async (data) => {
        const pokemon = await createPokemon(data);
        return pokemon;
    }));
}

// Create a single Pokemon
async function createPokemon(data) {
    const pokemon = {
        id: data.id,
        name: data.name,
        type: data.type,
        level: 50,
        maxHp: data.baseHp,
        currentHp: data.baseHp,
        sprite: await getPokemonSprite(data.id),
        moves: generateMoves(data.type),
        megaStone: data.megaStone || null,
        megaForm: data.megaForm || null,
        isMegaEvolved: false,
        originalData: data
    };
    
    return pokemon;
}

// Get Pokemon sprite from PokeAPI sprites
async function getPokemonSprite(pokemonId, megaForm = null) {
    try {
        let spriteUrl;
        
        if (megaForm) {
            // Use correct mega evolution sprite URLs
            spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;
            
            // For mega forms, try the specific mega sprite first
            const megaSpriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}-${megaForm}.png`;
            
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => resolve(megaSpriteUrl);
                img.onerror = () => {
                    // Fallback to regular sprite if mega sprite not found
                    const fallbackImg = new Image();
                    fallbackImg.onload = () => resolve(spriteUrl);
                    fallbackImg.onerror = () => resolve(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`);
                    fallbackImg.src = spriteUrl;
                };
                img.src = megaSpriteUrl;
            });
        } else {
            // Regular Pokemon sprite
            spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => resolve(spriteUrl);
                img.onerror = () => resolve(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png`);
                img.src = spriteUrl;
            });
        }
    } catch (error) {
        return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png`;
    }
}

// Generate moves for a Pokemon based on its types
function generateMoves(types) {
    const moves = [];
    
    // Add moves from Pokemon's types
    types.forEach(type => {
        if (moveDatabase[type] && moveDatabase[type].length > 0) {
            const typeMoves = [...moveDatabase[type]];
            // Add 1-2 moves from this type
            for (let i = 0; i < Math.min(2, typeMoves.length) && moves.length < 4; i++) {
                const randomIndex = Math.floor(Math.random() * typeMoves.length);
                const move = { ...typeMoves[randomIndex] };
                move.currentPP = move.pp;
                moves.push(move);
                typeMoves.splice(randomIndex, 1);
            }
        }
    });
    
    // Add normal type moves if needed
    while (moves.length < 4) {
        const normalMoves = moveDatabase.normal;
        const move = { ...normalMoves[Math.floor(Math.random() * normalMoves.length)] };
        move.currentPP = move.pp;
        if (!moves.find(m => m.name === move.name)) {
            moves.push(move);
        }
    }
    
    return moves.slice(0, 4);
}

// Fallback team creation without API
function createTeamsWithFallback() {
    const shuffled = [...pokemonDatabase].sort(() => Math.random() - 0.5);
    
    gameState.playerTeam = shuffled.slice(0, 3).map(data => ({
        id: data.id,
        name: data.name,
        type: data.type,
        level: 50,
        maxHp: data.baseHp,
        currentHp: data.baseHp,
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data.id}.png`,
        moves: generateMoves(data.type)
    }));
    
    gameState.enemyTeam = shuffled.slice(3, 6).map(data => ({
        id: data.id,
        name: data.name,
        type: data.type,
        level: 50,
        maxHp: data.baseHp,
        currentHp: data.baseHp,
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data.id}.png`,
        moves: generateMoves(data.type)
    }));
    
    updateTeamDisplay();
    updateBattleField();
    updateMoveButtons();
    showMessage(`Battle Start! ${gameState.playerTeam[0].name} vs ${gameState.enemyTeam[0].name}!`);
    showLoadingScreen(false);
}

// Update team display (pokeballs)
function updateTeamDisplay() {
    // Update player team display
    const playerTeamDisplay = document.getElementById('player-team-display');
    playerTeamDisplay.innerHTML = '';
    gameState.playerTeam.forEach((pokemon, index) => {
        const pokeball = document.createElement('div');
        pokeball.className = 'pokeball-indicator';
        if (pokemon.currentHp <= 0) pokeball.classList.add('fainted');
        if (index === gameState.currentPlayerPokemon) pokeball.classList.add('active');
        pokeball.title = `${pokemon.name} - ${pokemon.currentHp}/${pokemon.maxHp} HP`;
        playerTeamDisplay.appendChild(pokeball);
    });
    
    // Update enemy team display
    const enemyTeamDisplay = document.getElementById('enemy-team-display');
    enemyTeamDisplay.innerHTML = '';
    gameState.enemyTeam.forEach((pokemon, index) => {
        const pokeball = document.createElement('div');
        pokeball.className = 'pokeball-indicator';
        if (pokemon.currentHp <= 0) pokeball.classList.add('fainted');
        if (index === gameState.currentEnemyPokemon) pokeball.classList.add('active');
        pokeball.title = `${pokemon.name} - ${pokemon.currentHp}/${pokemon.maxHp} HP`;
        enemyTeamDisplay.appendChild(pokeball);
    });
}

// Update battlefield with current Pokemon
function updateBattleField() {
    const playerPokemon = gameState.playerTeam[gameState.currentPlayerPokemon];
    const enemyPokemon = gameState.enemyTeam[gameState.currentEnemyPokemon];
    
    // Update player Pokemon
    document.getElementById('player-name').textContent = playerPokemon.name;
    document.getElementById('player-sprite').src = playerPokemon.sprite;
    updateHP('player', playerPokemon);
    
    // Update mega evolution button visibility
    updateMegaButton();
    
    // Apply mega evolution glow if evolved
    const playerSprite = document.getElementById('player-sprite');
    if (playerPokemon.isMegaEvolved) {
        playerSprite.classList.add('mega-evolved');
    } else {
        playerSprite.classList.remove('mega-evolved');
    }
    
    // Update enemy Pokemon
    document.getElementById('enemy-name').textContent = enemyPokemon.name;
    document.getElementById('enemy-sprite').src = enemyPokemon.sprite;
    updateHP('enemy', enemyPokemon);
    
    // Apply mega evolution glow if enemy is evolved
    const enemySprite = document.getElementById('enemy-sprite');
    if (enemyPokemon.isMegaEvolved) {
        enemySprite.classList.add('mega-evolved');
    } else {
        enemySprite.classList.remove('mega-evolved');
    }
}

// Update move buttons
function updateMoveButtons() {
    const playerPokemon = gameState.playerTeam[gameState.currentPlayerPokemon];
    
    playerPokemon.moves.forEach((move, index) => {
        const button = document.getElementById(`move-${index + 1}`);
        if (button) {
            button.innerHTML = `
                ${move.name}
                <span class="move-pp">PP ${move.currentPP}/${move.pp}</span>
            `;
            button.onclick = () => {
                audioManager.playSound('ui', 'button_click');
                handlePlayerAttack(index);
            };
            button.onmouseenter = () => {
                if (!button.disabled) {
                    audioManager.playSound('ui', 'button_hover');
                }
            };
            button.disabled = move.currentPP <= 0;
        }
    });
}

// Handle player attack
function handlePlayerAttack(moveIndex) {
    if (gameState.battleInProgress) return;
    
    const playerPokemon = gameState.playerTeam[gameState.currentPlayerPokemon];
    const move = playerPokemon.moves[moveIndex];
    
    if (move.currentPP <= 0) {
        showMessage(`${move.name} has no PP left!`);
        return;
    }
    
    gameState.battleInProgress = true;
    disableButtons(true);
    
    // Use move
    move.currentPP--;
    updateMoveButtons();
    
    // Animate attack
    const playerSprite = document.getElementById('player-sprite');
    playerSprite.classList.add('attack-animation');
    
    // Play move animation effect
    playMoveAnimation(move.type, 'enemy');
    
    // Play move sound effect
    audioManager.playSound('moves', move.type);
    
    // Add background impact effect based on move power
    const impactType = move.power >= 80 ? 'wave' : move.power >= 50 ? 'flash' : 'shake';
    addBackgroundImpact(impactType);
    
    setTimeout(() => {
        playerSprite.classList.remove('attack-animation');
        
        // Calculate and apply damage
        const damage = calculateDamage(playerPokemon, gameState.enemyTeam[gameState.currentEnemyPokemon], move);
        applyDamage('enemy', damage);
        
        // Show enhanced move narrative
        const narrative = showMoveNarrative(playerPokemon, move, damage.effectiveness);
        showMessage(narrative);
        
        // Check if enemy fainted
        if (gameState.enemyTeam[gameState.currentEnemyPokemon].currentHp <= 0) {
            handlePokemonFaint('enemy');
        } else {
            // Enemy turn
            setTimeout(enemyAttack, 2000);
        }
    }, 800);
}

// Calculate damage
function calculateDamage(attacker, defender, move) {
    let damage = move.power;
    
    // Apply mega evolution power boost
    if (attacker.isMegaEvolved && megaEvolutions[attacker.id]) {
        damage = Math.floor(damage * megaEvolutions[attacker.id].powerBoost);
    }
    
    let effectiveness = 1;
    
    // Calculate type effectiveness
    defender.type.forEach(defType => {
        if (typeChart[move.type]) {
            if (typeChart[move.type].strong.includes(defType)) {
                effectiveness *= 2;
            } else if (typeChart[move.type].weak.includes(defType)) {
                effectiveness *= 0.5;
            } else if (typeChart[move.type].immune && typeChart[move.type].immune.includes(defType)) {
                effectiveness *= 0;
            }
        }
    });
    
    // Apply effectiveness and randomness
    damage = Math.floor(damage * effectiveness);
    damage += Math.floor(Math.random() * 5) - 2;
    damage = Math.max(effectiveness > 0 ? 1 : 0, damage);
    
    return { amount: damage, effectiveness };
}

// Apply damage to Pokemon
function applyDamage(target, damageData) {
    const pokemon = target === 'player' 
        ? gameState.playerTeam[gameState.currentPlayerPokemon]
        : gameState.enemyTeam[gameState.currentEnemyPokemon];
    
    pokemon.currentHp = Math.max(0, pokemon.currentHp - damageData.amount);
    
    // Update HP bar
    updateHP(target, pokemon);
    
    // Add epic hit flicker effect
    addHitFlicker(target, damageData.amount);
    
    // Update team display
    updateTeamDisplay();
}

// Enemy attack
function enemyAttack() {
    const enemyPokemon = gameState.enemyTeam[gameState.currentEnemyPokemon];
    const validMoves = enemyPokemon.moves.filter(m => m.currentPP > 0);
    
    if (validMoves.length === 0) {
        // No moves with PP, struggle or skip
        showMessage(`${enemyPokemon.name} has no moves left!`);
        endTurn();
        return;
    }
    
    const move = validMoves[Math.floor(Math.random() * validMoves.length)];
    move.currentPP--;
    
    const enemySprite = document.getElementById('enemy-sprite');
    enemySprite.classList.add('attack-animation');
    
    // Play move animation effect
    playMoveAnimation(move.type, 'player');
    
    // Play move sound effect
    audioManager.playSound('moves', move.type);
    
    // Add background impact effect based on move power
    const impactType = move.power >= 80 ? 'wave' : move.power >= 50 ? 'flash' : 'shake';
    addBackgroundImpact(impactType);
    
    setTimeout(() => {
        enemySprite.classList.remove('attack-animation');
        
        const damage = calculateDamage(enemyPokemon, gameState.playerTeam[gameState.currentPlayerPokemon], move);
        applyDamage('player', damage);
        
        const narrative = showMoveNarrative(enemyPokemon, move, damage.effectiveness);
        showMessage(narrative);
        
        if (gameState.playerTeam[gameState.currentPlayerPokemon].currentHp <= 0) {
            handlePokemonFaint('player');
        } else {
            endTurn();
        }
    }, 800);
}

// Handle Pokemon fainting
function handlePokemonFaint(side) {
    const pokemon = side === 'player' 
        ? gameState.playerTeam[gameState.currentPlayerPokemon]
        : gameState.enemyTeam[gameState.currentEnemyPokemon];
    
    // Dramatic fainting message
    const faintMessages = [
        `${pokemon.name} collapses from exhaustion!`,
        `${pokemon.name}'s eyes close as it falls to the ground...`,
        `${pokemon.name} can't battle anymore!`,
        `${pokemon.name} gives its all but ultimately falls!`
    ];
    showMessage(faintMessages[Math.floor(Math.random() * faintMessages.length)]);
    
    // Play fainting sound effect
    audioManager.playSound('ui', 'faint');
    
    updateTeamDisplay();
    
    setTimeout(() => {
        if (side === 'player') {
            const alivePokemon = gameState.playerTeam.filter(p => p.currentHp > 0);
            if (alivePokemon.length === 0) {
                endBattle(false);
            } else {
                showSwapMenu(true);
            }
        } else {
            const alivePokemon = gameState.enemyTeam.filter(p => p.currentHp > 0);
            if (alivePokemon.length === 0) {
                endBattle(true);
            } else {
                // Auto-switch to next enemy Pokemon
                for (let i = 0; i < gameState.enemyTeam.length; i++) {
                    if (gameState.enemyTeam[i].currentHp > 0) {
                        gameState.currentEnemyPokemon = i;
                        break;
                    }
                }
                updateBattleField();
                updateTeamDisplay();
                showMessage(`Enemy sent out ${gameState.enemyTeam[gameState.currentEnemyPokemon].name}!`);
                setTimeout(endTurn, 2000);
            }
        }
    }, 2000);
}

// Show swap menu
function showSwapMenu(forced = false) {
    // Play menu open sound
    audioManager.playSound('ui', 'menu_open');
    
    const swapMenu = document.getElementById('swap-menu');
    const swapList = document.getElementById('swap-pokemon-list');
    
    swapList.innerHTML = '';
    
    gameState.playerTeam.forEach((pokemon, index) => {
        if (index === gameState.currentPlayerPokemon && !forced) return;
        if (pokemon.currentHp <= 0) return;
        
        const item = document.createElement('div');
        item.className = 'swap-pokemon-item';
        item.innerHTML = `
            <img src="${pokemon.sprite}" class="swap-pokemon-sprite" alt="${pokemon.name}">
            <div class="swap-pokemon-info">
                <span class="swap-pokemon-name">${pokemon.name}</span>
                <span class="swap-pokemon-hp">HP: ${pokemon.currentHp}/${pokemon.maxHp}</span>
            </div>
        `;
        item.onclick = () => swapPokemon(index, forced);
        swapList.appendChild(item);
    });
    
    // Hide cancel button if forced swap
    document.querySelector('.cancel-btn').style.display = forced ? 'none' : 'block';
    
    swapMenu.classList.remove('hidden');
}

// Hide swap menu
function hideSwapMenu() {
    // Play menu close sound
    audioManager.playSound('ui', 'menu_close');
    
    document.getElementById('swap-menu').classList.add('hidden');
}

// Swap Pokemon
function swapPokemon(index, forced = false) {
    const oldPokemon = gameState.playerTeam[gameState.currentPlayerPokemon];
    gameState.currentPlayerPokemon = index;
    const newPokemon = gameState.playerTeam[index];
    
    hideSwapMenu();
    updateBattleField();
    updateTeamDisplay();
    updateMoveButtons();
    
    if (!forced) {
        showMessage(`Come back, ${oldPokemon.name}! Go, ${newPokemon.name}!`);
        // Enemy gets to attack after swap
        setTimeout(enemyAttack, 2000);
    } else {
        showMessage(`Go, ${newPokemon.name}!`);
        setTimeout(endTurn, 2000);
    }
}

// Use potion
function usePotion() {
    if (gameState.battleInProgress || gameState.potionCount <= 0) return;
    
    const pokemon = gameState.playerTeam[gameState.currentPlayerPokemon];
    if (pokemon.currentHp >= pokemon.maxHp) {
        showMessage(`${pokemon.name} is already at full health!`);
        return;
    }
    
    gameState.battleInProgress = true;
    disableButtons(true);
    
    const healAmount = 50;
    const actualHeal = Math.min(healAmount, pokemon.maxHp - pokemon.currentHp);
    pokemon.currentHp = Math.min(pokemon.maxHp, pokemon.currentHp + healAmount);
    
    // Play healing sound effect
    audioManager.playSound('ui', 'heal');
    
    gameState.potionCount--;
    updateHP('player', pokemon);
    updateTeamDisplay();
    
    // Update potion button
    const potionBtn = document.querySelector('.heal-btn');
    potionBtn.textContent = `🧪 Potion (${gameState.potionCount})`;
    if (gameState.potionCount <= 0) {
        potionBtn.disabled = true;
    }
    
    const healingMessages = [
        `${pokemon.name} drinks the potion and feels revitalized!`,
        `The healing potion restores ${pokemon.name}'s strength!`,
        `${pokemon.name} glows with renewed energy after using the potion!`,
        `The magical elixir heals ${pokemon.name} for ${actualHeal} HP!`
    ];
    showMessage(healingMessages[Math.floor(Math.random() * healingMessages.length)]);
    
    // Enemy turn
    setTimeout(enemyAttack, 2000);
}

// Update HP bars
function updateHP(side, pokemon) {
    const hpBar = document.getElementById(`${side}-hp`);
    const hpText = document.getElementById(`${side}-hp-text`);
    const hpPercent = (pokemon.currentHp / pokemon.maxHp) * 100;
    
    hpBar.style.width = hpPercent + '%';
    hpText.textContent = `${pokemon.currentHp}/${pokemon.maxHp}`;
    
    // Update color
    hpBar.classList.remove('low-hp', 'critical-hp');
    if (hpPercent <= 20) {
        hpBar.classList.add('critical-hp');
    } else if (hpPercent <= 50) {
        hpBar.classList.add('low-hp');
    }
}

// End turn
function endTurn() {
    gameState.battleInProgress = false;
    disableButtons(false);
    showMessage(`What will ${gameState.playerTeam[gameState.currentPlayerPokemon].name} do?`);
}

// Story and Dialogue Functions

// Play intro story
function playIntroStory() {
    const location = gameState.currentLocation || storyData.locations[0]; // Use the already selected location
    const introText = storyData.introScenes[Math.floor(Math.random() * storyData.introScenes.length)];
    const battleIntro = storyData.battleIntros[Math.floor(Math.random() * storyData.battleIntros.length)];
    
    // Clear any existing timeouts
    clearStoryTimeouts();
    
    // Hide action buttons during story and show skip button
    disableButtons(true);
    showSkipButton(true);
    
    // Play story sequence
    showStoryText(`📍 ${location.name}`);
    
    const timeout1 = setTimeout(() => {
        showStoryText(introText);
        const timeout2 = setTimeout(() => {
            showDialogue(gameState.rivalName, `${gameState.playerName}! I've been waiting for you. ${battleIntro}`);
            const timeout3 = setTimeout(() => {
                showDialogue(gameState.playerName, "I won't back down! Let's see what you've got!");
                const timeout4 = setTimeout(() => {
                    finishIntroStory();
                }, 3000);
                gameState.storyTimeouts.push(timeout4);
            }, 3000);
            gameState.storyTimeouts.push(timeout3);
        }, 3000);
        gameState.storyTimeouts.push(timeout2);
    }, 2000);
    gameState.storyTimeouts.push(timeout1);
}

// Finish intro story and start battle
function finishIntroStory() {
    clearStoryElements();
    showSkipButton(false);
    showMessage(`${gameState.rivalName} sent out ${gameState.enemyTeam[0].name}!`);
    const timeout1 = setTimeout(() => {
        showMessage(`Go, ${gameState.playerTeam[0].name}! I choose you!`);
        const timeout2 = setTimeout(() => {
            endTurn();
        }, 2000);
        gameState.storyTimeouts.push(timeout2);
    }, 2000);
    gameState.storyTimeouts.push(timeout1);
}

// Skip intro dialog
function skipIntro() {
    clearStoryTimeouts();
    finishIntroStory();
}

// Clear all story timeouts
function clearStoryTimeouts() {
    gameState.storyTimeouts.forEach(timeoutId => {
        clearTimeout(timeoutId);
    });
    gameState.storyTimeouts = [];
}

// Show/hide skip button
function showSkipButton(show) {
    const skipBtn = document.getElementById('skip-btn');
    if (show) {
        skipBtn.classList.remove('hidden');
    } else {
        skipBtn.classList.add('hidden');
    }
}

// Show story text with typewriter effect
function showStoryText(text) {
    const storyElement = document.getElementById('story-text');
    const dialogueBox = document.getElementById('dialogue-box');
    const continueBtn = document.getElementById('continue-btn');
    
    storyElement.textContent = text;
    storyElement.style.display = 'block';
    dialogueBox.style.display = 'none';
    continueBtn.classList.add('hidden');
}

// Show character dialogue
function showDialogue(speaker, dialogue) {
    const storyElement = document.getElementById('story-text');
    const dialogueBox = document.getElementById('dialogue-box');
    const speakerElement = document.getElementById('speaker');
    const dialogueElement = document.getElementById('dialogue');
    
    storyElement.style.display = 'none';
    dialogueBox.style.display = 'block';
    speakerElement.textContent = speaker + ':';
    dialogueElement.textContent = dialogue;
}

// Clear story elements
function clearStoryElements() {
    document.getElementById('story-text').style.display = 'none';
    document.getElementById('dialogue-box').style.display = 'none';
    document.getElementById('continue-btn').classList.add('hidden');
}

// Enhanced show message with narrative flair
function showMessage(message) {
    clearStoryElements();
    document.getElementById('battle-message').textContent = message;
}

// Show enhanced move narrative
function showMoveNarrative(pokemon, move, effectiveness) {
    const moveType = move.type;
    const narratives = storyData.moveNarratives[moveType] || ["unleashes a powerful attack!"];
    const narrative = narratives[Math.floor(Math.random() * narratives.length)];
    
    let message = `${pokemon.name} ${narrative} ${pokemon.name} used ${move.name}!`;
    
    if (effectiveness > 1) {
        message += " The attack strikes with devastating effectiveness!";
    } else if (effectiveness < 1 && effectiveness > 0) {
        message += " The attack seems less effective than hoped...";
    } else if (effectiveness === 0) {
        message += " But the attack had no effect whatsoever!";
    }
    
    return message;
}

// Continue story (for interactive dialogue)
function continueStory() {
    // This can be expanded for branching dialogue
    const continueBtn = document.getElementById('continue-btn');
    continueBtn.classList.add('hidden');
}

// Disable/enable buttons
function disableButtons(disable) {
    document.querySelectorAll('.action-btn').forEach(btn => {
        if (!btn.classList.contains('heal-btn') || gameState.potionCount > 0) {
            btn.disabled = disable;
        }
    });
}

// Show/hide loading screen
function showLoadingScreen(show) {
    const loadingScreen = document.getElementById('loading-screen');
    if (show) {
        loadingScreen.classList.remove('hidden');
    } else {
        loadingScreen.classList.add('hidden');
    }
}

// End battle with story conclusion
function endBattle(playerWon) {
    gameState.battleInProgress = true;
    disableButtons(true);
    
    const gameOverScreen = document.getElementById('game-over');
    const gameOverText = document.getElementById('game-over-text');
    
    if (playerWon) {
        gameOverText.textContent = '🏆 Victory! 🏆';
        // Play victory music
        audioManager.stopBGM();
        audioManager.playSound('ui', 'victory');
        const victoryStory = storyData.victoryStories[Math.floor(Math.random() * storyData.victoryStories.length)];
        
        // Play victory dialogue sequence
        setTimeout(() => {
            showDialogue(gameState.rivalName, "No way... I can't believe you won!");
            setTimeout(() => {
                showDialogue(gameState.playerName, "That was an amazing battle! Your Pokemon are really strong!");
                setTimeout(() => {
                    showStoryText(victoryStory);
                    setTimeout(() => {
                        clearStoryElements();
                        showMessage("You are victorious! The bond with your Pokemon grows stronger!");
                        setTimeout(() => {
                            gameOverScreen.classList.remove('hidden');
                        }, 2000);
                    }, 3000);
                }, 3000);
            }, 3000);
        }, 1000);
        
    } else {
        gameOverText.textContent = '💔 Defeated 💔';
        // Play defeat music
        audioManager.stopBGM();
        audioManager.playSound('ui', 'defeat');
        const defeatStory = storyData.defeatStories[Math.floor(Math.random() * storyData.defeatStories.length)];
        
        // Play defeat dialogue sequence
        setTimeout(() => {
            showDialogue(gameState.rivalName, "I knew I could count on my Pokemon! Better luck next time!");
            setTimeout(() => {
                showDialogue(gameState.playerName, "Your Pokemon were incredible... I need to train harder!");
                setTimeout(() => {
                    showStoryText(defeatStory);
                    setTimeout(() => {
                        clearStoryElements();
                        showMessage("You were defeated, but this is just the beginning of your journey!");
                        setTimeout(() => {
                            gameOverScreen.classList.remove('hidden');
                        }, 2000);
                    }, 3000);
                }, 3000);
            }, 3000);
        }, 1000);
    }
}

// Reset game
function resetGame() {
    gameState.playerTeam = [];
    gameState.enemyTeam = [];
    gameState.currentPlayerPokemon = 0;
    gameState.currentEnemyPokemon = 0;
    gameState.battleInProgress = false;
    gameState.potionCount = 3;
    gameState.megaEvolutionUsed = false;
    gameState.playerMegaStone = null;
    
    // Reset card system for new unboxing
    cardSystem.unboxedPokemon = [];
    
    // Hide game over screen and show unboxing
    document.getElementById('game-over').classList.add('hidden');
    
    // Reset potion button
    const potionBtn = document.querySelector('.heal-btn');
    potionBtn.textContent = `🧪 Potion (3)`;
    potionBtn.disabled = false;
    
    // Hide game over screen
    document.getElementById('game-over').classList.add('hidden');
    
    // Reinitialize
    initGame();
}

// Play move animation based on type
function playMoveAnimation(moveType, target) {
    const effectContainer = document.getElementById('move-effect-container');
    const targetSprite = document.getElementById(`${target}-sprite`);
    
    // Clear previous effects
    effectContainer.innerHTML = '';
    effectContainer.className = 'move-effect';
    
    // Get target position for particle effects
    const targetRect = targetSprite.getBoundingClientRect();
    const containerRect = effectContainer.getBoundingClientRect();
    const targetX = targetRect.left + targetRect.width / 2 - containerRect.left;
    const targetY = targetRect.top + targetRect.height / 2 - containerRect.top;
    
    switch(moveType) {
        case 'electric':
            effectContainer.classList.add('electric-effect');
            createThunderBolt(effectContainer);
            createElectricParticles(effectContainer, targetX, targetY);
            break;
            
        case 'fire':
            effectContainer.classList.add('fire-effect');
            createFireParticles(effectContainer, targetX, targetY);
            break;
            
        case 'water':
            effectContainer.classList.add('water-effect');
            createWaterBubbles(effectContainer, targetX, targetY);
            break;
            
        case 'grass':
            effectContainer.classList.add('grass-effect');
            createLeafParticles(effectContainer, targetX, targetY);
            break;
            
        case 'ice':
            effectContainer.classList.add('ice-effect');
            createIceShards(effectContainer, targetX, targetY);
            break;
            
        case 'psychic':
            effectContainer.classList.add('psychic-effect');
            createPsychicRings(effectContainer, targetX, targetY);
            break;
            
        case 'dragon':
            effectContainer.classList.add('dragon-effect');
            createDragonPulse(effectContainer, targetX, targetY);
            break;
            
        case 'fighting':
            effectContainer.classList.add('fighting-effect');
            createImpactStar(effectContainer, targetX, targetY);
            break;
            
        case 'ghost':
            effectContainer.classList.add('ghost-effect');
            createGhostWisps(effectContainer, targetX, targetY);
            break;
            
        case 'dark':
            effectContainer.classList.add('dark-effect');
            createDarkPulse(effectContainer, targetX, targetY);
            break;
            
        case 'poison':
            effectContainer.classList.add('poison-effect');
            createPoisonBubbles(effectContainer, targetX, targetY);
            break;
            
        case 'ground':
            effectContainer.classList.add('ground-effect');
            createRockParticles(effectContainer, targetX, targetY);
            break;
            
        case 'flying':
            effectContainer.classList.add('flying-effect');
            createWindEffect(effectContainer);
            break;
            
        case 'steel':
            effectContainer.classList.add('steel-effect');
            createSteelShine(effectContainer, targetX, targetY);
            break;
            
        case 'normal':
        default:
            effectContainer.classList.add('normal-effect');
            break;
    }
    
    // Clear effects after animation
    setTimeout(() => {
        effectContainer.innerHTML = '';
        effectContainer.className = 'move-effect';
    }, 1500);
}

// Create thunder bolt effect
function createThunderBolt(container) {
    const bolt = document.createElement('div');
    bolt.className = 'thunder-bolt';
    container.appendChild(bolt);
}

// Create electric particles
function createElectricParticles(container, x, y) {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const spark = document.createElement('div');
            spark.style.position = 'absolute';
            spark.style.left = x + 'px';
            spark.style.top = y + 'px';
            spark.style.width = '10px';
            spark.style.height = '10px';
            spark.style.background = '#ffff00';
            spark.style.borderRadius = '50%';
            spark.style.boxShadow = '0 0 10px #ffff00';
            spark.style.animation = 'electricSpark 0.5s ease-out forwards';
            container.appendChild(spark);
        }, i * 100);
    }
}

// Create fire particles
function createFireParticles(container, x, y) {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'fire-particles';
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'fire-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.setProperty('--x', `${(Math.random() - 0.5) * 200}px`);
        particle.style.setProperty('--y', `${(Math.random() - 0.5) * 200}px`);
        particleContainer.appendChild(particle);
    }
    
    container.appendChild(particleContainer);
}

// Create water bubbles
function createWaterBubbles(container, x, y) {
    const bubbleContainer = document.createElement('div');
    bubbleContainer.className = 'water-bubbles';
    
    for (let i = 0; i < 6; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        const size = 15 + Math.random() * 20;
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.left = (x - size/2 + (Math.random() - 0.5) * 50) + 'px';
        bubble.style.top = (y - size/2) + 'px';
        bubble.style.animationDelay = (i * 0.1) + 's';
        bubbleContainer.appendChild(bubble);
    }
    
    container.appendChild(bubbleContainer);
}

// Create leaf particles
function createLeafParticles(container, x, y) {
    const leafContainer = document.createElement('div');
    leafContainer.className = 'leaf-particles';
    
    for (let i = 0; i < 6; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf';
        leaf.style.left = (x + (Math.random() - 0.5) * 100) + 'px';
        leaf.style.top = (y - 50) + 'px';
        leaf.style.animationDelay = (i * 0.15) + 's';
        leafContainer.appendChild(leaf);
    }
    
    container.appendChild(leafContainer);
}

// Create ice shards
function createIceShards(container, x, y) {
    const shardContainer = document.createElement('div');
    shardContainer.className = 'ice-shards';
    
    for (let i = 0; i < 8; i++) {
        const shard = document.createElement('div');
        shard.className = 'ice-shard';
        shard.style.left = x + 'px';
        shard.style.top = y + 'px';
        shard.style.setProperty('--x', `${(Math.random() - 0.5) * 150}px`);
        shard.style.setProperty('--y', `${(Math.random() - 0.5) * 150}px`);
        shard.style.animationDelay = (i * 0.05) + 's';
        shardContainer.appendChild(shard);
    }
    
    container.appendChild(shardContainer);
}

// Create psychic rings
function createPsychicRings(container, x, y) {
    const ringContainer = document.createElement('div');
    ringContainer.className = 'psychic-rings';
    
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const ring = document.createElement('div');
            ring.className = 'psychic-ring';
            ringContainer.appendChild(ring);
        }, i * 200);
    }
    
    container.appendChild(ringContainer);
}

// Create dragon pulse
function createDragonPulse(container, x, y) {
    const pulse = document.createElement('div');
    pulse.style.position = 'absolute';
    pulse.style.width = '100%';
    pulse.style.height = '100%';
    pulse.style.background = 'radial-gradient(circle at ' + x + 'px ' + y + 'px, rgba(148, 0, 211, 0.6) 0%, transparent 50%)';
    pulse.style.animation = 'dragonPulse 1s ease-out';
    container.appendChild(pulse);
}

// Create impact star for fighting moves
function createImpactStar(container, x, y) {
    const star = document.createElement('div');
    star.className = 'impact-star';
    container.appendChild(star);
}

// Create ghost wisps
function createGhostWisps(container, x, y) {
    for (let i = 0; i < 4; i++) {
        const wisp = document.createElement('div');
        wisp.className = 'ghost-wisp';
        wisp.style.left = x + 'px';
        wisp.style.top = y + 'px';
        wisp.style.setProperty('--x', `${(Math.random() - 0.5) * 100}px`);
        wisp.style.setProperty('--y', `${(Math.random() - 0.5) * 100}px`);
        wisp.style.animationDelay = (i * 0.2) + 's';
        container.appendChild(wisp);
    }
}

// Create dark pulse
function createDarkPulse(container, x, y) {
    const darkWave = document.createElement('div');
    darkWave.style.position = 'absolute';
    darkWave.style.width = '100%';
    darkWave.style.height = '100%';
    darkWave.style.background = 'radial-gradient(circle at ' + x + 'px ' + y + 'px, rgba(0, 0, 0, 0.8) 0%, transparent 50%)';
    darkWave.style.animation = 'darkPulse 1s ease-out';
    container.appendChild(darkWave);
}

// Create poison bubbles
function createPoisonBubbles(container, x, y) {
    for (let i = 0; i < 5; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'poison-bubble';
        bubble.style.left = (x + (Math.random() - 0.5) * 60) + 'px';
        bubble.style.top = y + 'px';
        bubble.style.animationDelay = (i * 0.15) + 's';
        container.appendChild(bubble);
    }
}

// Create rock particles for ground moves
function createRockParticles(container, x, y) {
    const rockContainer = document.createElement('div');
    rockContainer.className = 'rock-particles';
    
    for (let i = 0; i < 6; i++) {
        const rock = document.createElement('div');
        rock.className = 'rock';
        rock.style.left = (x + (Math.random() - 0.5) * 100) + 'px';
        rock.style.bottom = '0px';
        rock.style.animationDelay = (i * 0.1) + 's';
        rockContainer.appendChild(rock);
    }
    
    container.appendChild(rockContainer);
}

// Create wind effect for flying moves
function createWindEffect(container) {
    const windLines = document.createElement('div');
    windLines.className = 'wind-lines';
    container.appendChild(windLines);
}

// Create steel shine effect
function createSteelShine(container, x, y) {
    const shine = document.createElement('div');
    shine.style.position = 'absolute';
    shine.style.width = '100%';
    shine.style.height = '100%';
    shine.style.background = 'linear-gradient(135deg, transparent 30%, rgba(255, 255, 255, 0.8) 50%, transparent 70%)';
    shine.style.animation = 'steelShine 0.8s ease-out';
    container.appendChild(shine);
}

// Add CSS for electric spark animation
const style = document.createElement('style');
style.textContent = `
    @keyframes electricSpark {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(-50% + var(--spark-x, 0)), calc(-50% + var(--spark-y, 0))) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Mega Evolution Functions

// Assign random mega stone to player at battle start
function assignRandomMegaStone() {
    // Get all pokemon that can mega evolve from player's team
    const megaCapablePokemon = gameState.playerTeam.filter(p => p.megaStone);
    
    if (megaCapablePokemon.length > 0) {
        // Randomly select one of the player's mega-capable pokemon
        const selectedPokemon = megaCapablePokemon[Math.floor(Math.random() * megaCapablePokemon.length)];
        gameState.playerMegaStone = selectedPokemon.megaStone;
        
        showMessage(`You found a ${gameState.playerMegaStone}! You can now mega evolve ${selectedPokemon.name}!`);
    }
}

// Set battle background based on location
function setBattleBackground() {
    const battleBackground = document.getElementById('battle-background');
    const randomLocation = storyData.locations[Math.floor(Math.random() * storyData.locations.length)];
    
    // Remove existing background classes
    battleBackground.className = 'battle-background';
    
    // Add new background class
    battleBackground.classList.add(randomLocation.background);
    
    // Store current location for story purposes
    gameState.currentLocation = randomLocation;
    
    // Play background music for this environment
    audioManager.playSound('bgm', randomLocation.background);
}

// Add epic impact effects to battle
function addBackgroundImpact(impactType = 'shake') {
    const battleBackground = document.getElementById('battle-background');
    const battleArena = document.getElementById('battle-arena');
    
    // Remove any existing impact classes
    battleBackground.classList.remove('impact-shake', 'impact-flash', 'impact-wave');
    battleArena.classList.remove('screen-shake');
    
    // Add the specified impact class to background
    battleBackground.classList.add(`impact-${impactType}`);
    
    // Add screen shake for more powerful attacks
    if (impactType === 'wave' || impactType === 'flash') {
        battleArena.classList.add('screen-shake');
        
        // Remove screen shake after animation
        setTimeout(() => {
            battleArena.classList.remove('screen-shake');
        }, 600);
    }
    
    // Remove the impact class after animation completes
    const duration = impactType === 'wave' ? 1000 : impactType === 'flash' ? 600 : 800;
    setTimeout(() => {
        battleBackground.classList.remove(`impact-${impactType}`);
    }, duration);
}

// Add intense flickering effect to Pokemon on hit
function addHitFlicker(target, damageAmount = 20) {
    const spriteId = target === 'player' ? 'player-sprite' : 'enemy-sprite';
    const sprite = document.getElementById(spriteId);
    
    // Add hit animation classes
    sprite.classList.add('hit-animation');
    
    // Play hit sound effect based on damage amount
    let hitType = 'hit_light';
    if (damageAmount >= 50) hitType = 'hit_heavy';
    else if (damageAmount >= 25) hitType = 'hit_medium';
    
    // Check for critical hit (high damage relative to expectations)
    if (damageAmount >= 60) {
        audioManager.playSound('impacts', 'critical');
    } else {
        audioManager.playSound('impacts', hitType);
    }
    
    // Remove animation class after completion
    setTimeout(() => {
        sprite.classList.remove('hit-animation');
    }, 800);
}

// Update mega button visibility
function updateMegaButton() {
    const megaBtn = document.getElementById('mega-btn');
    const playerPokemon = gameState.playerTeam[gameState.currentPlayerPokemon];
    
    // Show button only if:
    // 1. Pokemon has a mega stone
    // 2. Player has the matching mega stone
    // 3. Pokemon isn't already mega evolved
    // 4. Mega evolution hasn't been used this battle
    if (playerPokemon.megaStone && 
        gameState.playerMegaStone === playerPokemon.megaStone &&
        !playerPokemon.isMegaEvolved && 
        !gameState.megaEvolutionUsed) {
        megaBtn.classList.remove('hidden');
        megaBtn.textContent = `✨ Use ${gameState.playerMegaStone}`;
    } else {
        megaBtn.classList.add('hidden');
    }
}

// Mega evolve current Pokemon
function megaEvolve() {
    if (gameState.battleInProgress || gameState.megaEvolutionUsed) return;
    
    const pokemon = gameState.playerTeam[gameState.currentPlayerPokemon];
    if (!pokemon.megaStone || pokemon.isMegaEvolved || gameState.playerMegaStone !== pokemon.megaStone) return;
    
    gameState.battleInProgress = true;
    disableButtons(true);
    
    // Play mega evolution animation and sound
    audioManager.playSound('ui', 'mega_evolution');
    playMegaEvolutionAnimation(pokemon);
    
    setTimeout(() => {
        // Apply mega evolution
        const megaData = megaEvolutions[pokemon.id];
        if (megaData && megaData.requiredStone === gameState.playerMegaStone) {
            // Update Pokemon data
            pokemon.isMegaEvolved = true;
            pokemon.name = megaData.name;
            pokemon.type = [...megaData.type];
            
            // Boost HP
            const hpBoost = megaData.hpBoost;
            const hpPercent = pokemon.currentHp / pokemon.maxHp;
            pokemon.maxHp += hpBoost;
            pokemon.currentHp = Math.floor(pokemon.maxHp * hpPercent);
            
            // Update sprite to mega form
            getPokemonSprite(pokemon.id, pokemon.megaForm).then(sprite => {
                pokemon.sprite = sprite;
                updateBattleField();
                updateMoveButtons();
            });
            
            // Mark mega evolution as used
            gameState.megaEvolutionUsed = true;
            
            // Update display
            updateBattleField();
            updateTeamDisplay();
            updateMoveButtons();
            
            // Mega evolution story moment
            setTimeout(() => {
                showStoryText(`A brilliant light envelops ${pokemon.originalData.name}!`);
                setTimeout(() => {
                    showDialogue(gameState.playerName, `The power of the ${gameState.playerMegaStone} is incredible!`);
                    setTimeout(() => {
                        clearStoryElements();
                        showMessage(`${pokemon.originalData.name} has Mega Evolved into ${pokemon.name}! Power surges through its body!`);
                    }, 2000);
                }, 2000);
            }, 1000);
        }
        
        // End turn after mega evolution
        setTimeout(() => {
            endTurn();
        }, 2000);
    }, 2000);
}

// Play mega evolution animation
function playMegaEvolutionAnimation(pokemon) {
    const effectContainer = document.getElementById('move-effect-container');
    const playerSprite = document.getElementById('player-sprite');
    
    // Clear previous effects
    effectContainer.innerHTML = '';
    effectContainer.className = 'move-effect mega-evolution-effect';
    
    // Create mega evolution sparkles
    const sparkleContainer = document.createElement('div');
    sparkleContainer.className = 'mega-sparkles';
    
    // Create multiple sparkles around the Pokemon
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'mega-sparkle';
            sparkle.style.left = '50%';
            sparkle.style.top = '50%';
            sparkle.style.setProperty('--x', `${(Math.random() - 0.5) * 300}px`);
            sparkle.style.setProperty('--y', `${(Math.random() - 0.5) * 300}px`);
            sparkleContainer.appendChild(sparkle);
        }, i * 100);
    }
    
    // Create expanding ring effect
    const ring = document.createElement('div');
    ring.className = 'mega-ring';
    
    effectContainer.appendChild(sparkleContainer);
    effectContainer.appendChild(ring);
    
    // Make player sprite glow during evolution
    playerSprite.style.filter = 'brightness(2) drop-shadow(0 0 30px #ffd700)';
    
    setTimeout(() => {
        playerSprite.style.filter = '';
        effectContainer.innerHTML = '';
        effectContainer.className = 'move-effect';
    }, 2000);
}

// Enemy mega evolution (random chance)
function tryEnemyMegaEvolution() {
    if (gameState.megaEvolutionUsed) return; // Only one mega per battle
    
    const enemyPokemon = gameState.enemyTeam[gameState.currentEnemyPokemon];
    if (!enemyPokemon.megaStone || enemyPokemon.isMegaEvolved) return;
    
    // 30% chance for enemy to mega evolve
    if (Math.random() < 0.3) {
        setTimeout(() => {
            showMessage(`The opposing ${enemyPokemon.name} is reacting to its ${enemyPokemon.megaStone}!`);
            
            setTimeout(() => {
                const megaData = megaEvolutions[enemyPokemon.id];
                if (megaData && megaData.requiredStone === enemyPokemon.megaStone) {
                    enemyPokemon.isMegaEvolved = true;
                    enemyPokemon.name = megaData.name;
                    enemyPokemon.type = [...megaData.type];
                    
                    const hpBoost = megaData.hpBoost;
                    const hpPercent = enemyPokemon.currentHp / enemyPokemon.maxHp;
                    enemyPokemon.maxHp += hpBoost;
                    enemyPokemon.currentHp = Math.floor(enemyPokemon.maxHp * hpPercent);
                    
                    getPokemonSprite(enemyPokemon.id, enemyPokemon.megaForm).then(sprite => {
                        enemyPokemon.sprite = sprite;
                        updateBattleField();
                    });
                    
                    updateBattleField();
                    updateTeamDisplay();
                    
                    showMessage(`The opposing ${enemyPokemon.originalData.name} has Mega Evolved into ${enemyPokemon.name}!`);
                }
            }, 1500);
        }, 3000);
    }
}

// Card Unboxing System
const cardSystem = {
    unboxedPokemon: [],
    rarities: {
        common: { weight: 50, color: '#9e9e9e' },
        uncommon: { weight: 30, color: '#4caf50' },
        rare: { weight: 15, color: '#2196f3' },
        'ultra-rare': { weight: 4, color: '#9c27b0' },
        legendary: { weight: 1, color: '#ff9800' }
    }
};

function showUnboxingScreen() {
    document.getElementById('unboxing-screen').classList.remove('hidden');
    document.getElementById('loading-screen').classList.add('hidden');
    audioManager.stopBGM();
    audioManager.playCardOpenSound();
}

function openPack() {
    const packElement = document.getElementById('card-pack');
    const instructionElement = document.querySelector('.pack-instruction');
    
    packElement.style.pointerEvents = 'none';
    packElement.style.animation = 'packOpen 0.8s ease-out forwards';
    instructionElement.style.opacity = '0';
    
    audioManager.playCardOpenSound();
    
    setTimeout(() => {
        generateRandomPokemon();
        showCards();
    }, 800);
}

function generateRandomPokemon() {
    const pokemonPool = [
        // Starters and popular Pokemon with type diversity
        { id: 1, name: 'Bulbasaur', types: ['grass', 'poison'] },
        { id: 4, name: 'Charmander', types: ['fire'] },
        { id: 7, name: 'Squirtle', types: ['water'] },
        { id: 25, name: 'Pikachu', types: ['electric'] },
        { id: 39, name: 'Jigglypuff', types: ['normal', 'fairy'] },
        { id: 94, name: 'Gengar', types: ['ghost', 'poison'] },
        { id: 150, name: 'Mewtwo', types: ['psychic'] },
        { id: 144, name: 'Articuno', types: ['ice', 'flying'] },
        { id: 145, name: 'Zapdos', types: ['electric', 'flying'] },
        { id: 146, name: 'Moltres', types: ['fire', 'flying'] },
        { id: 54, name: 'Psyduck', types: ['water'] },
        { id: 104, name: 'Cubone', types: ['ground'] },
        { id: 56, name: 'Mankey', types: ['fighting'] },
        { id: 74, name: 'Geodude', types: ['rock', 'ground'] },
        { id: 81, name: 'Magnemite', types: ['electric', 'steel'] },
        { id: 92, name: 'Gastly', types: ['ghost', 'poison'] },
        { id: 95, name: 'Onix', types: ['rock', 'ground'] },
        { id: 16, name: 'Pidgey', types: ['normal', 'flying'] },
        { id: 19, name: 'Rattata', types: ['normal'] },
        { id: 129, name: 'Magikarp', types: ['water'] },
        { id: 130, name: 'Gyarados', types: ['water', 'flying'] },
        { id: 6, name: 'Charizard', types: ['fire', 'flying'] },
        { id: 9, name: 'Blastoise', types: ['water'] },
        { id: 3, name: 'Venusaur', types: ['grass', 'poison'] },
        { id: 65, name: 'Alakazam', types: ['psychic'] },
        { id: 68, name: 'Machamp', types: ['fighting'] },
        { id: 78, name: 'Rapidash', types: ['fire'] },
        { id: 87, name: 'Dewgong', types: ['water', 'ice'] },
        { id: 106, name: 'Hitmonlee', types: ['fighting'] },
        { id: 131, name: 'Lapras', types: ['water', 'ice'] }
    ];
    
    cardSystem.unboxedPokemon = [];
    
    for (let i = 0; i < 3; i++) {
        const randomPokemon = pokemonPool[Math.floor(Math.random() * pokemonPool.length)];
        const rarity = determineRarity();
        
        cardSystem.unboxedPokemon.push({
            ...randomPokemon,
            rarity: rarity,
            hp: Math.floor(Math.random() * 50) + 80 + (getRarityBonus(rarity) * 20),
            level: Math.floor(Math.random() * 10) + 45 + getRarityBonus(rarity)
        });
    }
}

function determineRarity() {
    const rand = Math.random() * 100;
    let cumulative = 0;
    
    for (const [rarity, data] of Object.entries(cardSystem.rarities)) {
        cumulative += data.weight;
        if (rand <= cumulative) {
            return rarity;
        }
    }
    return 'common';
}

function getRarityBonus(rarity) {
    const bonuses = {
        'common': 0,
        'uncommon': 1,
        'rare': 2,
        'ultra-rare': 4,
        'legendary': 6
    };
    return bonuses[rarity] || 0;
}

function getTypeColor(type) {
    const typeColors = {
        normal: '#A8A878',
        fire: '#F08030',
        water: '#6890F0',
        electric: '#F8D030',
        grass: '#78C850',
        ice: '#98D8D8',
        fighting: '#C03028',
        poison: '#A040A0',
        ground: '#E0C068',
        flying: '#A890F0',
        psychic: '#F85888',
        bug: '#A8B820',
        rock: '#B8A038',
        ghost: '#705898',
        dragon: '#7038F8',
        dark: '#705848',
        steel: '#B8B8D0',
        fairy: '#EE99AC'
    };
    return typeColors[type] || '#68A090';
}

function hasMegaStone(pokemonId) {
    const megaCapable = [6, 9, 3, 94, 150, 130, 65, 448, 445]; // Pokemon IDs that can mega evolve
    return megaCapable.includes(pokemonId);
}

function getMegaStone(pokemonId) {
    const megaStones = {
        6: 'Charizardite X',
        9: 'Blastoisinite', 
        3: 'Venusaurite',
        94: 'Gengarite',
        150: 'Mewtwonite X',
        130: 'Gyaradosite',
        65: 'Alakazite',
        448: 'Lucarionite',
        445: 'Garchompite'
    };
    return megaStones[pokemonId] || null;
}

async function showCards() {
    const packContainer = document.querySelector('.pack-container');
    const cardsReveal = document.getElementById('cards-reveal');
    const cardsContainer = document.getElementById('cards-container');
    
    packContainer.style.display = 'none';
    cardsReveal.classList.remove('hidden');
    
    cardsContainer.innerHTML = '';
    
    // Create cards with flip animation
    for (let i = 0; i < cardSystem.unboxedPokemon.length; i++) {
        const pokemon = cardSystem.unboxedPokemon[i];
        const cardElement = document.createElement('div');
        cardElement.className = 'pokemon-card';
        cardElement.innerHTML = `
            <div class="card-back"></div>
            <div class="card-front">
                <img class="pokemon-image" src="" alt="${pokemon.name}">
                <div class="pokemon-name">${pokemon.name}</div>
                <div class="pokemon-type" style="background: ${getTypeColor(pokemon.types[0])}">${pokemon.types[0].toUpperCase()}</div>
                <div class="pokemon-rarity rarity-${pokemon.rarity}">${pokemon.rarity.toUpperCase()}</div>
            </div>
        `;
        
        cardsContainer.appendChild(cardElement);
        
        // Load Pokemon sprite
        try {
            const sprite = await getPokemonSprite(pokemon.id);
            cardElement.querySelector('.pokemon-image').src = sprite;
        } catch (error) {
            console.log('Could not load sprite for', pokemon.name);
            // Use fallback sprite
            cardElement.querySelector('.pokemon-image').src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;
        }
        
        // Staggered card flip animation
        setTimeout(() => {
            audioManager.playCardFlipSound();
            cardElement.classList.add('flipping');
            setTimeout(() => {
                cardElement.classList.add('revealed');
                cardElement.classList.remove('flipping');
            }, 500);
        }, i * 400);
    }
}

async function startBattleWithCards() {
    const unboxingScreen = document.getElementById('unboxing-screen');
    unboxingScreen.classList.add('hidden');
    
    // Convert unboxed Pokemon to battle format with sprites
    gameState.playerTeam = await Promise.all(cardSystem.unboxedPokemon.map(async (pokemon, index) => ({
        id: pokemon.id,
        name: pokemon.name,
        types: pokemon.types,
        type: pokemon.types, // Add type field for compatibility
        maxHp: pokemon.hp,
        currentHp: pokemon.hp,
        level: pokemon.level,
        fainted: false,
        moves: generateMoves(pokemon.types),
        sprite: await getPokemonSprite(pokemon.id).catch(() => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`),
        megaStone: hasMegaStone(pokemon.id) ? getMegaStone(pokemon.id) : null,
        megaEvolved: false,
        originalData: pokemon
    })));
    
    // Initialize the battle
    initGame();
}

// Start the game when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize audio system
    audioManager.init();
    
    // Set up audio controls
    const bgmSlider = document.getElementById('bgm-volume');
    const sfxSlider = document.getElementById('sfx-volume');
    
    bgmSlider.addEventListener('input', function() {
        audioManager.setBGMVolume(this.value / 100);
    });
    
    sfxSlider.addEventListener('input', function() {
        audioManager.setSFXVolume(this.value / 100);
    });
    
    // Resume audio context on user interaction (browser requirement)
    const resumeAudio = function() {
        if (audioManager.audioContext && audioManager.audioContext.state === 'suspended') {
            audioManager.audioContext.resume().then(() => {
                console.log('Audio context resumed');
                // Restart BGM if needed
                audioManager.restartBGM();
            });
        }
        // Remove listeners after first interaction
        document.removeEventListener('click', resumeAudio);
        document.removeEventListener('keydown', resumeAudio);
    };
    
    document.addEventListener('click', resumeAudio);
    document.addEventListener('keydown', resumeAudio);
    
    // Initialize game
    initGame();
});