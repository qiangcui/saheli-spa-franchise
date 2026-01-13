import React, { useState } from 'react';
import USAMapComponent from "react-usa-map";

interface USAMapProps {
    onStateClick?: (stateName: string) => void;
    selectedState?: string;
}

const ABBR_TO_NAME: { [key: string]: string } = {
    "AL": "Alabama", "AK": "Alaska", "AZ": "Arizona", "AR": "Arkansas", "CA": "California",
    "CO": "Colorado", "CT": "Connecticut", "DE": "Delaware", "FL": "Florida", "GA": "Georgia",
    "HI": "Hawaii", "ID": "Idaho", "IL": "Illinois", "IN": "Indiana", "IA": "Iowa",
    "KS": "Kansas", "KY": "Kentucky", "LA": "Louisiana", "ME": "Maine", "MD": "Maryland",
    "MA": "Massachusetts", "MI": "Michigan", "MN": "Minnesota", "MS": "Mississippi", "MO": "Missouri",
    "MT": "Montana", "NE": "Nebraska", "NV": "Nevada", "NH": "New Hampshire", "NJ": "New Jersey",
    "NM": "New Mexico", "NY": "New York", "NC": "North Carolina", "ND": "North Dakota", "OH": "Ohio",
    "OK": "Oklahoma", "OR": "Oregon", "PA": "Pennsylvania", "RI": "Rhode Island", "SC": "South Carolina",
    "SD": "South Dakota", "TN": "Tennessee", "TX": "Texas", "UT": "Utah", "VT": "Vermont",
    "VA": "Virginia", "WA": "Washington", "WV": "West Virginia", "WI": "Wisconsin", "WY": "Wyoming"
};

const AVAILABLE_STATES = [
    "TX", "FL", "CA", "NY", "IL", "GA", "CO", "AZ", "WA", "NC",
    "NV", "UT", "NM", "OR", "ID", "MT", "WY", "ND", "SD", "NE",
    "KS", "OK", "MO", "AR", "LA", "MS", "AL", "TN", "KY", "OH",
    "MI", "WI", "MN", "IA", "PA", "VA", "WV", "MD", "DE", "NJ",
    "CT", "RI", "MA", "NH", "VT", "ME", "SC", "IN"
];

const NAME_TO_ABBR: { [key: string]: string } = Object.fromEntries(
    Object.entries(ABBR_TO_NAME).map(([abbr, name]) => [name, abbr])
);

const USAMap: React.FC<USAMapProps> = ({ onStateClick, selectedState }) => {
    const isAvailable = (stateId: string) => {
        return AVAILABLE_STATES.includes(stateId);
    };

    const mapHandler = (event: any) => {
        const abbr = event.target.dataset.name;
        if (!isAvailable(abbr)) return;
        const fullName = ABBR_TO_NAME[abbr] || abbr;
        onStateClick?.(fullName);
    };

    const statesCustomConfig = () => {
        const config: any = {};
        const selectedAbbr = selectedState ? NAME_TO_ABBR[selectedState] : null;

        Object.keys(ABBR_TO_NAME).forEach(abbr => {
            const available = isAvailable(abbr);
            const isSelected = abbr === selectedAbbr;

            config[abbr] = {
                fill: available || isSelected ? "#C6A42E" : "#333333",
            };
        });
        return config;
    };

    return (
        <div className="relative w-full max-w-5xl mx-auto py-12 px-4 select-none usa-map-container">
            <style>{`
        .usa-map-container svg {
          filter: drop-shadow(0 30px 60px rgba(0,0,0,0.8));
          width: 100%;
          height: auto;
        }
        .usa-map-container path {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          stroke: rgba(255,255,255,0.06);
          stroke-width: 1px;
          outline: none !important;
        }
        /* Style for available states */
        ${AVAILABLE_STATES.map(abbr => `
          .usa-map-container path[data-name="${abbr}"] {
            cursor: pointer;
          }
          .usa-map-container path[data-name="${abbr}"]:hover {
            filter: brightness(1.2);
            stroke: #C6A42E !important;
            stroke-width: 2px !important;
          }
        `).join('')}
        
        /* Style for unavailable states */
        .usa-map-container path:not(${AVAILABLE_STATES.map(abbr => `[data-name="${abbr}"]`).join(',')}) {
          pointer-events: none;
          opacity: 0.6;
        }
      `}</style>

            <div className="w-full relative">
                <USAMapComponent
                    onClick={mapHandler}
                    customize={statesCustomConfig()}
                    width="100%"
                />

                {/* Legend Overlay */}
                <div className="absolute top-4 right-4 bg-luxury-black/70 backdrop-blur-xl p-5 rounded-sm border border-gold-500/20 hidden xl:block shadow-2xl">
                    <h3 className="text-gold-500 font-serif italic text-xl mb-4 tracking-wide">Market Availability</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-gold-500 rounded-full shadow-[0_0_10px_rgba(198,164,46,0.5)]"></div>
                            <span className="text-[10px] text-white uppercase tracking-[0.2em] font-bold">Now Franchising</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-[#333333] rounded-full border border-white/20"></div>
                            <span className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-bold">Coming Soon</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-16 text-center">
                <p className="text-gold-200/20 text-[9px] uppercase tracking-[0.6em] font-light">
                    Select an available state to start your application
                </p>
            </div>
        </div>
    );
};

export default USAMap;
