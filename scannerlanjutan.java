import java.util.Scanner;

public class scannerlanjutan {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.err.print("masukan nama kamu :");
        String nama = sc.nextLine();

        System.err.println("nama saya adalah :" + nama);

        System.err.print("masukan alamat kamu :");
        String alamat = sc.nextLine();

        System.err.println("alamat saya adalah :" + alamat);

        System.err.print("masukan kelas kamu :");
        String kelas = sc.nextLine();

        System.err.println("kelas saya adalah :" + kelas);

        System.err.print("masukan tinggi badan kamu :");
        String tinggibadan = sc.nextLine();

        System.err.println("tinggi badan saya adalah :" + tinggibadan);
        sc.close();
    }
}