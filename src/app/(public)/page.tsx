
import { Footer } from "./_components/footer"
import { Header } from "./_components/header"
import { Hero } from "./_components/hero"
import { Profissionais } from "./_components/profissionais"
import { getProfissionais } from "./_data-access/get-profissionais"

export const revalidate = 120;

export default async function Home(){
  
  const profissionais = await getProfissionais();

  return (
    <div className="flex flex-col min-h-screen">
      <Header/>
      <div>
        <Hero/>
        <Profissionais profissionais={profissionais || []}/>
        <Footer/>
      </div>
    </div>
  )
}