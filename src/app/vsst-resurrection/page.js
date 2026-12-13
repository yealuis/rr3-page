"use client"
import { VSSTRE } from "@/components/seasons/season";
import RaceEvents from "@/components/tables/RaceEvents";
import Link from "next/link";
import styles from "./page.module.css";

export default function Resurrection() {
  return (
    <div className={styles.resurrection}>
      <Link href={"/vsst-resurrection/estadisticas"} className={styles.link} ><span>Estadísticas</span></Link>
      <RaceEvents 
        raceEvent={VSSTRE}/>
    </div>
  )
}