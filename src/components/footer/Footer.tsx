import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";

function Footer() {
    
    let date = new Date().getFullYear()

  return (
    <>
        <div className="w-full bg-blue-950 text-white flex justify-center py-4">
            <div className="container flex flex-col items-center py-4">
                <p>
                    Farmácia Vita | Desenvolvido com React ❤ {date}
                </p>
                <p className='text-lg'>Acesse nossas redes sociais</p>
                <div className='flex gap-2'>
                    <LinkedinLogoIcon size={48} weight='bold' />
                    <InstagramLogoIcon size={48} weight='bold' />
                    <FacebookLogoIcon size={48} weight='bold' />
                </div>
            </div>
        </div>
    </>
  )
}

export default Footer;