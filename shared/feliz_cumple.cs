using System;
using System.Threading;

namespace FelizCumpleJavier
{
    class Program
    {
        static void Main(string[] args)
        {
            // Configuración inicial
            string mentorName = "Javier";
            DateTime today = DateTime.Now;

            Console.Title = $"Celebrating {mentorName}";
            Console.ForegroundColor = ConsoleColor.Cyan;

       
            try
            {
                Console.WriteLine("\n Inicializando protocolo de celebración...");
                Thread.Sleep(1500); 
                Console.Clear();

                Console.WriteLine("\t*************************************************");
                Console.WriteLine($"\t     ¡FELIZ CUMPLEAÑOS, {mentorName.ToUpper()}!   ");
                Console.WriteLine("\t*************************************************");
                
                Console.ForegroundColor = ConsoleColor.White;
                Console.WriteLine("\n\tEjecutando lista de agradecimientos:\n");

                /* * ==============================================================
                 * NOTA DEL DESARROLLADOR:
                 * * Estimado Javier:
                 * * Más que un jefe o un profesor, has sido un verdadero mentor.
                 * Gracias por la paciencia enseñándome .NET,
                 * por confiar en mí como ayudante y por darme la gran
                 * oportunidad de formar parte de tu equipo en la empresa.
                 * * Mi crecimiento profesional es resultado de tu guía.
                 * Toda mi admiración y respeto hoy y siempre.
                 * ==============================================================
                 */

                string[] wishes = {
                    " [+] Salud y éxito en todos los proyectos.",
                    " [+] Un año lleno de código limpio y cero bugs.",
                    " [+] Gracias por ser inspiración y guía."
                };

                foreach (var wish in wishes)
                {
                    Console.WriteLine(wish);
                    Thread.Sleep(500);
                }

                Console.WriteLine("\n\t-------------------------------------------------");
                Console.WriteLine("\t   return \"¡Que pases un día excelente!\";");
                Console.WriteLine("\t-------------------------------------------------");
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error: No se puede procesar tanta gratitud. StackOverflowException.");
            }

            Console.Read();
        }
    }
}