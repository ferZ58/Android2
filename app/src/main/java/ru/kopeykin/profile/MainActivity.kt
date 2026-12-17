package ru.kopeykin.profile

import android.app.Activity
import android.os.Bundle
import android.view.View
import android.widget.Toast

class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        findViewById<View>(R.id.showContacts).setOnClickListener { showContacts() }
        findViewById<View>(R.id.mail).setOnClickListener { showContacts() }
        findViewById<View>(R.id.profile).setOnClickListener {
            val name = getString(R.string.student)
            val group = getString(R.string.group)
            Toast.makeText(this, "$name\n$group", Toast.LENGTH_SHORT).show()
        }
    }

    private fun showContacts() {
        // Демонстрационные контакты для учебного проекта.
        val email = "kopeykin@example.com"
        val phone = "+7 (000) 000-00-00"
        Toast.makeText(this, "$email\n$phone", Toast.LENGTH_SHORT).show()
    }
}
