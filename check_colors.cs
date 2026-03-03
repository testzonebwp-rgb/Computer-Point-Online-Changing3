using System;
using System.Drawing;

class Program
{
    static void Main()
    {
        using (Bitmap bmp = new Bitmap("logo_backup.png"))
        {
            Console.WriteLine("0,0      : " + bmp.GetPixel(0,0));
            Console.WriteLine("w-1,0    : " + bmp.GetPixel(bmp.Width-1,0));
            Console.WriteLine("0,h-1    : " + bmp.GetPixel(0,bmp.Height-1));
            Console.WriteLine("w-1,h-1  : " + bmp.GetPixel(bmp.Width-1,bmp.Height-1));
            
            // Check top edge middle
            Console.WriteLine("w/2,0    : " + bmp.GetPixel(bmp.Width/2,0));
            // Check left edge middle
            Console.WriteLine("0,h/2    : " + bmp.GetPixel(0,bmp.Height/2));
        }
    }
}
