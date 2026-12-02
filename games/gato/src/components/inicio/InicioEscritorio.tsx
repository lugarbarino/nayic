import svgPaths from "../../svg/inicio-escritorio";
import imgSnake1 from "../../assets/interfaz/corazon-firma.webp";
import img110 from "../../assets/logo-gato.webp";
import img191 from "../../assets/inicio/burbujas.webp";
import imgGato1 from "../../assets/inicio/gato.webp";
import imgGato3 from "../../assets/escenario/bordes-cueva.webp";
import imgRojoTop1 from "../../assets/inicio/roja-arriba-1.webp";
import imgRojoTop3 from "../../assets/inicio/roja-arriba-3.webp";
import imgAzulAbajo2 from "../../assets/inicio/azul-abajo-2.webp";
import img151 from "../../assets/carga/cristal-chico.webp";
import imgRojoAbajo2 from "../../assets/inicio/roja-abajo-2.webp";
import imgLilaTop2 from "../../assets/inicio/lila-arriba-2.webp";
import img41 from "../../assets/carga/murcielago.webp";
import imgAzulMedio6 from "../../assets/inicio/azul-medio-6.webp";
import imgLilaMedio1 from "../../assets/inicio/lila-medio-1.webp";
import Frame139 from "./Escenario";
import { instruccionSubir } from "./instruccion";

function Frame8() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#f2abb5] group-hover:text-white text-[16px] text-center tracking-[-0.32px] w-[82px] transition-colors">
        <p className="css-4hzbpn leading-[1.2]">{`Hecho con `}</p>
      </div>
      <div className="relative shrink-0 size-[32px]" data-name="snake 1">
        <img alt="love" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSnake1} />
      </div>
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#f2abb5] group-hover:text-white text-[16px] text-center tracking-[-0.32px] w-[31px] transition-colors">
        <p className="css-4hzbpn leading-[1.2]">por</p>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="col-1 h-[23.112px] ml-0 mt-0 relative row-1 w-[87px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 87.0001 23.1116">
        <g id="Group 2">
          <path d={svgPaths.p21c72f80} fill="var(--fill-0, #FEFEFE)" id="Vector" />
          <path d={svgPaths.p15fe8f00} fill="var(--fill-0, #603B63)" id="Vector_2" />
          <path d={svgPaths.p3fec5bf2} fill="var(--fill-0, #603B63)" id="Vector_3" />
          <path d={svgPaths.p3f01ab00} fill="var(--fill-0, #603B63)" id="Vector_4" />
          <path d={svgPaths.p3737b600} fill="var(--fill-0, #603B63)" id="Vector_5" />
          <path d={svgPaths.p10d4f700} fill="var(--fill-0, #603B63)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Group8() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] leading-[0] relative shrink-0">
      <Group />
    </div>
  );
}

// "Hecho con ❤ por Nayic" (texto + corazón + logo), sin posición: lo usa también el inicio horizontal
export function FirmaNayic() {
  return (
    <>
      <Frame8 />
      <Group8 />
    </>
  );
}

function Frame7() {
  return (
    <a 
      href="https://nayic.com.ar/"
      target="_blank"
      rel="noopener noreferrer"
      className="absolute content-stretch flex gap-[8px] items-center left-[calc(50%+0.5px)] top-[calc(50%+267px)] translate-x-[-50%] translate-y-[-50%] cursor-pointer group z-50 transition-transform hover:translate-y-[calc(-50%-2px)]"
    >
      <Frame8 />
      <Group8 />
    </a>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-center justify-center pb-[20px] pt-0 px-0 relative shrink-0 text-center w-[233px]">
      <div className="flex flex-col font-['Capriola:Regular',sans-serif] h-[60px] justify-center leading-[0] not-italic relative shrink-0 text-[#4e3767] text-[32px] w-[298px]">
        <p className="css-4hzbpn leading-[36.4px]">Empezá tu aventura</p>
      </div>
      <p className="css-4hzbpn font-['SF_Pro:Medium_Italic',sans-serif] font-[508] italic leading-[23.399px] relative shrink-0 text-[#3c3c3e] text-[17.697px] w-[234px]" style={{ fontVariationSettings: "'YAXS' 436" }}>{instruccionSubir()}</p>
      <p className="css-4hzbpn font-['SF_Pro:Medium_Italic',sans-serif] font-[508] italic leading-[0] relative shrink-0 text-[#3c3c3e] text-[17.697px] w-[234px]" style={{ fontVariationSettings: "'YAXS' 436" }}>
        <span className="font-['SF_Pro:Bold_Italic',sans-serif] font-bold leading-[23.399px]" style={{ fontVariationSettings: "'YAXS' 430" }}>{`¡Cuidado! `}</span>
        <span className="leading-[23.399px]">Si parás, te caés.</span>
      </p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[11.061px] items-center relative shrink-0 w-full">
      <div className="h-[169px] relative shrink-0 w-[400px]" data-name="1 10">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[236.36%] left-[-0.16%] max-w-none top-[-68.99%] w-full" src={img110} />
        </div>
      </div>
      <Frame6 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full">
      <Frame5 />
    </div>
  );
}

function Frame({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-[#8e3274] content-stretch flex h-[79.769px] items-center justify-center p-[26.59px] relative rounded-[31.908px] shrink-0 w-[288.231px] cursor-pointer hover:brightness-110 transition-all active:scale-95"
    >
      <p className="css-4hzbpn font-['SF_Pro:Medium',sans-serif] font-[510] leading-[32.971px] relative shrink-0 text-[#ededed] text-[25.526px] text-center w-[181.461px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Empezá a jugar
      </p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-14px_4px_0px_rgba(0,0,0,0.25)]" />
    </button>
  );
}

function Frame1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[297.803px]">
      <Frame4 />
      <Frame onClick={onClick} />
    </div>
  );
}

function Frame2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-white h-[407px] relative rounded-[31.908px] shadow-[0px_1.064px_19.038px_4.254px_rgba(0,0,0,0.15)] shrink-0 w-full scale-75 md:scale-100 origin-center">
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex items-end px-[30.844px] py-[34.035px] relative size-full">
          <Frame1 onClick={onClick} />
        </div>
      </div>
    </div>
  );
}

function Frame3({ onClick }: { onClick?: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col h-[388.225px] items-center left-[calc(50%+0.5px)] top-[calc(50%-0.89px)] translate-x-[-50%] translate-y-[-50%] w-[368px]">
      <Frame2 onClick={onClick} />
    </div>
  );
}

function Group3({ onClick }: { onClick?: () => void }) {
  return (
    <div className="absolute contents left-[calc(50%+0.5px)] top-[calc(50%-0.89px)] translate-x-[-50%] translate-y-[-50%]">
      <Frame3 onClick={onClick} />
    </div>
  );
}

function Group4({ onClick }: { onClick?: () => void }) {
  return (
    <div className="absolute contents left-[calc(50%+0.5px)] top-[calc(50%-0.89px)] translate-x-[-50%] translate-y-[-50%]">
      <Group3 onClick={onClick} />
    </div>
  );
}

function Group5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="absolute contents left-[calc(50%+0.5px)] top-[calc(50%-0.89px)] translate-x-[-50%] translate-y-[-50%]">
      <Group4 onClick={onClick} />
    </div>
  );
}

function Group6({ onClick }: { onClick?: () => void }) {
  return (
    <div className="absolute contents left-[calc(50%+0.5px)] top-[calc(50%-0.89px)] translate-x-[-50%] translate-y-[-50%]">
      <Group5 onClick={onClick} />
    </div>
  );
}

function Group7({ onClick }: { onClick?: () => void }) {
  return (
    <div className="absolute contents left-[calc(50%+0.5px)] top-[calc(50%-0.89px)] translate-x-[-50%] translate-y-[-50%]">
      <Group6 onClick={onClick} />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[calc(50%-295.59px)] top-[calc(50%+113.58px)] translate-x-[-50%] translate-y-[-50%]">
      <div className="absolute flex h-[126.521px] items-center justify-center left-[calc(50%-289.34px)] top-[calc(50%+101.42px)] translate-x-[-50%] translate-y-[-50%] w-[99.315px]" style={{ "--transform-inner-width": "1563", "--transform-inner-height": "1566.5" } as React.CSSProperties}>
        <div className="flex-none rotate-[8.253deg]">
          <div className="h-[115.724px] relative w-[83.569px]" data-name="19 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[220.45%] left-[-89.94%] max-w-none top-0 w-[305.27%]" src={img191} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[18.164px] left-[calc(50%-342.66px)] top-[calc(50%+114.77px)] translate-x-[-50%] translate-y-[-50%] w-[17.673px]" data-name="19 2">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[810.31%] left-[-416.84%] max-w-none top-[-405.43%] w-[831.02%]" src={img191} />
        </div>
      </div>
      <div className="absolute h-[35.912px] left-[calc(50%-327.89px)] top-[calc(50%+171.04px)] translate-x-[-50%] translate-y-[-50%] w-[34.941px]" data-name="19 3">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[810.31%] left-[-416.84%] max-w-none top-[-405.43%] w-[831.02%]" src={img191} />
        </div>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[calc(50%-223.5px)] top-[calc(50%+53.5px)] translate-x-[-50%] translate-y-[-50%]">
      <Group1 />
      <div className="absolute h-[208.385px] left-[calc(50%-209.69px)] top-[calc(50%+22.19px)] translate-x-[-50%] translate-y-[-50%] w-[228.39px]" data-name="gato 1">
        <div className="flota-suave absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[180.8%] left-[-22.26%] max-w-none top-[-39.6%] w-[164.96%]" src={imgGato1} />
        </div>
      </div>
    </div>
  );
}

function Fondo() {
  return (
    <div className="absolute bottom-[1.11px] h-[124.888px] left-[calc(50%-421.5px)] overflow-clip translate-x-[-50%] w-[800px]" data-name="FONDO">
      <div className="absolute left-0 size-[800px] top-[-675.11px]" data-name="gato 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGato3} />
      </div>
    </div>
  );
}

function Fondo1() {
  return (
    <div className="h-[124.888px] overflow-clip relative w-[800px]" data-name="FONDO">
      <div className="absolute left-0 size-[800px] top-[-675.11px]" data-name="gato 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGato3} />
      </div>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute bottom-[1.11px] contents left-[calc(50%-21.5px)] translate-x-[-50%]">
      <Fondo />
      <div className="absolute bottom-[1.11px] flex h-[124.888px] items-center justify-center left-[calc(50%+378.5px)] translate-x-[-50%] w-[800px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Fondo1 />
        </div>
      </div>
    </div>
  );
}

function Techo() {
  return (
    <div className="h-[86px] overflow-clip relative shrink-0 w-[800px]" data-name="TECHO">
      <div className="absolute left-[-5px] size-[557px] top-[-3px]" data-name="gato 3">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgGato3} />
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex h-[86px] items-center relative shrink-0 w-[552px]">
      <Techo />
    </div>
  );
}

function Techo1() {
  return (
    <div className="h-[86px] overflow-clip relative shrink-0 w-[800px]" data-name="TECHO">
      <div className="absolute left-[-5px] size-[557px] top-[-3px]" data-name="gato 3">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgGato3} />
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex h-[86px] items-center relative w-[552px]">
      <Techo1 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute content-stretch flex items-center left-0 top-0 scale-75 md:scale-100 origin-top-left">
      <Frame9 />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Frame10 />
        </div>
      </div>
      <Frame9 />
      <Frame9 />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Frame10 />
        </div>
      </div>
    </div>
  );
}

// soloFondo: dibuja solo la cueva (sin cartel ni gato); lo usa el inicio para celular girado
export default function Start({ onStartClick, soloFondo = false }: { onStartClick?: () => void; soloFondo?: boolean }) {
  return (
    <div className="relative size-full overflow-hidden" data-name="start" style={{ backgroundImage: "linear-gradient(134.984deg, rgb(75, 43, 107) 10.974%, rgb(120, 56, 80) 53.272%, rgb(41, 64, 139) 93.198%)" }}>
      {!soloFondo && <Frame7 />}
      {!soloFondo && <Group7 onClick={onStartClick} />}
      {!soloFondo && <Group2 />}
      <div className="absolute h-[166px] left-[calc(50%+183px)] top-[calc(50%-335px)] translate-x-[-50%] translate-y-[-50%] w-[35px]" data-name="rojo top_1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[170.24%] left-[-55.74%] max-w-none top-0 w-[806.56%]" src={imgRojoTop1} />
        </div>
      </div>
      <div className="absolute h-[166px] left-[calc(50%+134.5px)] top-[calc(50%-335px)] translate-x-[-50%] translate-y-[-50%] w-[74px]" data-name="rojo top_3">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[286.05%] left-[-123.38%] max-w-none top-0 w-[638.96%]" src={imgRojoTop3} />
        </div>
      </div>
      <div className="absolute h-[163px] left-[calc(50%+405.5px)] top-[calc(50%+276.5px)] translate-x-[-50%] translate-y-[-50%] w-[348px]" data-name="azul abajo_2">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[213.42%] left-[-0.1%] max-w-none top-[-113.42%] w-[100.2%]" src={imgAzulAbajo2} />
        </div>
      </div>
      {!soloFondo && (
      <div className="absolute h-[150px] left-[calc(50%+179px)] top-[calc(50%-14px)] translate-x-[-50%] translate-y-[-50%] w-[149px]" data-name="15 1">
        <div className="flota-suave flota-suave--cristal absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[145%] left-[-22.69%] max-w-none top-[-23.33%] w-[146.22%]" src={img151} />
        </div>
      </div>
      )}
      <div className="absolute h-[239px] left-[calc(50%-465px)] top-[calc(50%+241.5px)] translate-x-[-50%] translate-y-[-50%] w-[521px]" data-name="rojo abajo_2">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[218.14%] left-0 max-w-none top-[-117.92%] w-full" src={imgRojoAbajo2} />
        </div>
      </div>
      <div className="absolute h-[182px] left-[calc(50%-659.5px)] top-[calc(50%-323px)] translate-x-[-50%] translate-y-[-50%] w-[76px]" data-name="lila top_2">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[219.64%] left-[-105.32%] max-w-none top-0 w-[523.4%]" src={imgLilaTop2} />
        </div>
      </div>
      <div className="absolute bottom-[1.11px] left-1/2 -translate-x-1/2 w-full flex justify-center scale-75 md:scale-100 origin-bottom overflow-hidden">
        <Group9 />
      </div>
      <div className="absolute flex h-[149px] items-center justify-center left-[calc(50%-22px)] top-[calc(50%-259.5px)] translate-x-[-50%] translate-y-[-50%] w-[99px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[149px] relative w-[99px]" data-name="4 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[149.85%] left-[-53.44%] max-w-none top-[-15.08%] w-[225.28%]" src={img41} />
            </div>
          </div>
        </div>
      </div>
      <Frame11 />
      <div className="absolute h-[243px] left-[calc(50%+624px)] top-[calc(50%+9.5px)] translate-x-[-50%] translate-y-[-50%] w-[123px]" data-name="azul medio_6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[292.73%] left-[-308.18%] max-w-none top-[-69.52%] w-[577.67%]" src={imgAzulMedio6} />
        </div>
      </div>
      {/* Piedra redonda: nunca toca el logo. En compu se ubica respecto del centro (500px a la izquierda, como en el diseño de 1440), no del borde; en celular girado (soloFondo) va arriba a la derecha */}
      <div className={`absolute h-[113px] w-[126px] ${soloFondo ? "left-[85%] top-[3%]" : "left-[calc(50%-500px)] top-[149px]"}`} data-name="lila medio_1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[410%] left-[-37.95%] max-w-none top-[-224.66%] w-[369.92%]" src={imgLilaMedio1} />
        </div>
      </div>
      <div className="absolute bottom-[1.11px] left-1/2 -translate-x-1/2 w-full h-[124.888px] overflow-hidden">
        <Frame139 />
      </div>
    </div>
  );
}