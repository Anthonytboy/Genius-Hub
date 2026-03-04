import Image from "next/image";
import Link from "next/link"
import Logo from "@/img/logo.jpg"
import {Avatar, AvatarImage, AvatarFallback} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ThemeModeToggler from '@/components/ThemeToggler'



const Navbar = () => {
  return (
    <>
      <div className="bg-primary dark:bg-slate-700 text-white py-2 px-5 flex justify-between items-center">
        <Link href="/">
          {' '}
          <Image src={Logo} alt="GenuisHub" width={50} />
        </Link>

        <div className='flex items-center'>
         
            <ThemeModeToggler />

             <DropdownMenu>
          <DropdownMenuTrigger className="focus:outline-none">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback className="text-black">PF</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
       
              <DropdownMenuSeparator />

              <DropdownMenuItem>
                <Link href="/profile">Profile</Link>
              </DropdownMenuItem>  
             
              <DropdownMenuItem>
                <Link href="/auth">Logout</Link>
              </DropdownMenuItem>

             
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        </div>
       
      </div>
    </>
  );
}
 
export default Navbar;  