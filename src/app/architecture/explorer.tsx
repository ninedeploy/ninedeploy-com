"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, FileCode2, Network, Pause, Play, Server, Workflow } from "lucide-react";
import { site } from "@/lib/site";
import { maps } from "./maps";
import { Hardware } from "./hardware";
import "./explorer.css";

const icons = [Network, Workflow, Server];
const points = [[165,80],[95,245],[165,410],[400,245],[635,80],[705,245],[635,410]];
const colors = ["#88bcff","#88bcff","#88bcff","#b09aff","#57e3cd","#57e3cd","#57e3cd"];
const number = (i: number) => String(i+1).padStart(2,"0");

function cable(from: number, to: number) {
  const [x,y] = points[from], [u,v] = points[to];
  if (from !== 3 && to !== 3) {
    const bend = x < 400 ? 22 : 778;
    return `M${x} ${y} C${bend} ${y} ${bend} ${v} ${u} ${v}`;
  }
  return `M${x} ${y} C${(x+u)/2} ${y} ${(x+u)/2} ${v} ${u} ${v}`;
}

export function Explorer() {
  const [view, setView] = useState(0);
  const map = maps[view];
  const [active, setActive] = useState(map.start);
  const [paused, setPaused] = useState(false);
  const [tour, setTour] = useState(false);
  const part = map.parts[active];
  const count = map.parts.length;

  useEffect(() => {
    if (!tour) return;
    const timer = setTimeout(() => {
      if (active === count-1) setTour(false);
      else setActive(active+1);
    }, 6500);
    return () => clearTimeout(timer);
  }, [tour, active, count]);

  function select(index: number) {
    setTour(false);
    setActive((index + count) % count);
  }

  return (
    <section aria-label="Architecture explorer" className="arch-shell" data-paused={paused}>
      <div className="arch-toolbar">
        <div className="arch-views" role="group" aria-label="Architecture views">
          {maps.map((item, i) => {
            const Icon = icons[i];
            return <button key={item.name} aria-pressed={i===view} onClick={() => {
              if (i !== view) { setView(i); select(item.start); }
            }}><Icon size={17}/>{item.title}</button>;
          })}
        </div>
        <button className="arch-motion" aria-label={paused ? "Resume diagram motion" : "Pause diagram motion"} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={16}/> : <Pause size={16}/>}
        </button>
      </div>
      <div className="arch-body">
        <div className="arch-stage">
          <div className="arch-map" key={view}>
            <svg className="arch-wires" viewBox="0 0 800 510" preserveAspectRatio="none" fill="none" aria-hidden="true">
              {map.edges.map(([a,b],i) => {
                const d = cable(a,b);
                const color = colors[a===3 ? b : a];
                return <g key={i} stroke={color} opacity={a===active || b===active ? 1 : .53}>
                  <path d={d} strokeWidth="9" opacity=".09"/>
                  <path d={d} strokeWidth="1.5" opacity=".76"/>
                  <path d={d} pathLength="100" strokeWidth="4" strokeLinecap="round" strokeDasharray="3 97" className="arch-packet" style={{animationDelay: `-${i*.47}s`,color}}/>
                </g>;
              })}
            </svg>
            {map.parts.map((node,i) => (
              <button key={node.label} className="arch-node" aria-pressed={i===active}
                style={{left: points[i][0]/8+"%", top: points[i][1]/5.1+"%", color:colors[i]}}
                onClick={() => select(i)}>
                <span className="arch-device" style={{animationDelay: `-${i*.6}s`}}><Hardware shape={node.shape}/></span>
                <span className="arch-label">{view!==0 && <small>{number(i)} </small>}{node.label}</span>
              </button>
            ))}
          </div>
          <p className="arch-caption">{map.summary}</p>
        </div>
        <div className="arch-panel">
          <div className="arch-row">
            <span className="arch-meta">{view===1 ? "Stage" : "Component"} {number(active)} / {String(count).padStart(2,"0")}</span>
            <div className="flex gap-2">
              <button aria-label="Previous component" onClick={()=>select(active-1)}><ChevronLeft size={17}/></button>
              <button aria-label="Next component" onClick={()=>select(active+1)}><ChevronRight size={17}/></button>
            </div>
          </div>
          <div aria-live={tour ? "off" : "polite"} aria-atomic="true">
            <h2 className="heading">{part.label}</h2>
            <div className="arch-tech" style={{color:colors[active]}}>{part.technology}</div>
            <p>{part.detail}</p>
            <h3 className="arch-meta">Source · v{site.version}</h3>
            {part.files.map(file => (
              <a className="arch-file" key={file} title={file} href={`${site.github}/${file.includes(".") ? "blob" : "tree"}/${site.sourceCommit}/${file}`} target="_blank" rel="noreferrer">
                <FileCode2 size={15}/><span>{file.replace("apps/server/src/","")}</span><ArrowUpRight size={14}/>
              </a>
            ))}
          </div>
          <button className="arch-tour" onClick={() => {
            if (!tour) setActive(0);
            setTour(!tour);
          }}>{tour ? <Pause size={16}/> : <Play size={16}/>}{tour ? "Stop tour" : "Play guided tour"}</button>
        </div>
      </div>
    </section>
  );
}

