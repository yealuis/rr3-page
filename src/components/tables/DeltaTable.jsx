import styles from "./tables.module.css";
import Image from "next/image";

const DeltaTable = ({ drivers, title }) => {
  if (!drivers || drivers.length === 0) return null;
  const maxDelta = Math.max(0, ...drivers.slice(1).map(driver => driver.diff || 0));
  const leaderDisplay = drivers[0]?.deltaDisplay || "0.000s";
  const unidad = drivers[0]?.unidad || "";
  const unitFactor = ["km", "km/h", "m"].includes(unidad) ? 1 : 1000;
  const maxDisplayValue = maxDelta / unitFactor;
  const scaleMagnitude = maxDisplayValue > 0
    ? Math.max(unidad === "m" ? 10 : 0.1, 10 ** Math.floor(Math.log10(maxDisplayValue)))
    : unidad === "m" ? 10 : 0.1;
  const maxScaleValue = maxDelta > 0
    ? Math.ceil(maxDisplayValue / scaleMagnitude) * scaleMagnitude
    : 0;
  const scaleIntervals = maxScaleValue / scaleMagnitude;
  const scaleStep = scaleIntervals > 5 ? scaleMagnitude : scaleMagnitude / 2;
  const scaleSteps = maxScaleValue > 0 ? Math.round(maxScaleValue / scaleStep) : 0;
  const scaleMaxDelta = maxScaleValue * unitFactor;
  return (
    <div className={styles.deltaTable}>
      {title && <h2>{title}</h2>}
      <div className={styles.scrollTable}>
        <table className={`${styles.deltaTableInner} ${styles.table}`}>
          <thead>
            <tr>
              <th className={styles.th}>Piloto</th>
              <th className={styles.th}>Diferencia</th>
              <th className={styles.th}>Comparación</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={styles.td}>{drivers[0]?.name}</td>
              <td className={styles.td}>{leaderDisplay}</td>
              <td className={styles.tdBar}>
                <div className={styles.barContainer}>
                  <div className={styles.scaleMarker}>
                    <Image src={"/formula1Car.webp"} alt="Formula 1 Car" width={100} height={100} className={styles.carImage}/>
                  </div>
                </div>
              </td>
            </tr>
            {drivers.slice(1).map((driver, index) => (
              <tr key={index}>
                <td className={styles.td}>{driver.name}</td>
                <td className={styles.td}>{driver.deltaDisplay}</td>
                <td className={styles.tdBar}>
                  <div className={styles.barContainer}>
                    <div className={styles.deltaBar} style={{ width: scaleMaxDelta > 0 ? `${(driver.diff / scaleMaxDelta) * 100}%` : '0%' }}>
                      { index === drivers.length -2
                        ? <Image src={"/ambulance.webp"} alt="ambulance" width={100} height={100} className={styles.carImage}/>
                        : <Image src={"/formula1Car.webp"} alt="Formula 1 Car" width={100} height={100} className={styles.carImage}/>
                      }
                    </div>
                  </div>
                </td>
              </tr>
            ))}
            <tr>
              <td className={styles.td}></td>
              <td className={styles.td}></td>
              <td className={`${styles.td} ${styles.tdBar}`}>
                <div className={styles.scaleInner}>
                  {Array.from({ length: scaleSteps + 1 }, (_, i) => {
                    const value = i * scaleStep;
                    const displayValue = unidad === "m" ? Math.round(value) : value.toFixed(2);
                    return <span key={i}>{displayValue} {unidad}</span>;
                  })}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DeltaTable;
