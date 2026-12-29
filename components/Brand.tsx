import Image from 'next/image'

export default function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="brand-mark">
        <Image src="/logo.png" width={154} height={154} alt="" />
      </span>
      <span className={`whitespace-nowrap text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-asili-dark'}`}>
        Asili <span className={light ? 'text-[#e2bd70]' : 'text-asili-green'}>Tech</span>
      </span>
    </span>
  )
}
