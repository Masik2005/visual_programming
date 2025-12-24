/********************************************************************************
** Form generated from reading UI file 'form.ui'
**
** Created by: Qt User Interface Compiler version 5.12.4
**
** WARNING! All changes made in this file will be lost when recompiling UI file!
********************************************************************************/

#ifndef UI_FORM_H
#define UI_FORM_H

#include <QtCore/QVariant>
#include <QtWidgets/QApplication>
#include <QtWidgets/QTextEdit>
#include <QtWidgets/QWidget>

QT_BEGIN_NAMESPACE

class Ui_Form
{
public:
    QTextEdit *textEdit;

    void setupUi(QWidget *Form)
    {
        if (Form->objectName().isEmpty())
            Form->setObjectName(QString::fromUtf8("Form"));
        Form->resize(400, 300);
        textEdit = new QTextEdit(Form);
        textEdit->setObjectName(QString::fromUtf8("textEdit"));
        textEdit->setGeometry(QRect(10, 10, 381, 281));

        retranslateUi(Form);

        QMetaObject::connectSlotsByName(Form);
    } // setupUi

    void retranslateUi(QWidget *Form)
    {
        Form->setWindowTitle(QApplication::translate("Form", "\320\236 \320\277\321\200\320\276\320\263\321\200\320\260\320\274\320\274\320\265", nullptr));
        textEdit->setHtml(QApplication::translate("Form", "<!DOCTYPE HTML PUBLIC \"-//W3C//DTD HTML 4.0//EN\" \"http://www.w3.org/TR/REC-html40/strict.dtd\">\n"
"<html><head><meta name=\"qrichtext\" content=\"1\" /><style type=\"text/css\">\n"
"p, li { white-space: pre-wrap; }\n"
"</style></head><body style=\" font-family:'Ubuntu Sans'; font-size:11pt; font-weight:400; font-style:normal;\">\n"
"<p style=\" margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt; font-weight:600;\">\320\230\321\201\320\277\320\276\320\273\321\214\320\267\320\276\320\262\320\260\320\275\320\270\320\265:</span></p>\n"
"<p style=\" margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt;\">\342\200\242 \320\246\320\270\321\204\321\200\321\213 \320\270 \320\276\320\277\320\265\321\200\320\260\321\206\320\270\320\270: +, -, \303\227, \303\267, =</span></p>\n"
"<p style=\" marg"
                        "in-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt;\">\342\200\242 \320\237\320\276\320\264\320\264\320\265\321\200\320\266\320\272\320\260 \320\272\320\273\320\260\320\262\320\270\320\260\321\202\321\203\321\200\321\213</span></p>\n"
"<p style=\" margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt;\">\342\200\242 % - \320\277\321\200\320\276\321\206\320\265\320\275\321\202\321\213, +/- - \321\201\320\274\320\265\320\275\320\260 \320\267\320\275\320\260\320\272\320\260</span></p>\n"
"<p style=\" margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt;\">\342\200\242 \320\241 - \321\201\320\261\321\200\320\276\321\201<br />\342\200\242 Del - \321\203\320\264\320\260\320\273\320\265\320"
                        "\275\320\270\320\265 \320\277\320\276\321\201\320\273\320\265\320\264\320\275\320\265\320\271 \320\262\320\262\320\265\320\264\320\265\320\275\320\275\320\276\320\271 \321\206\320\270\321\204\321\200\321\213</span></p>\n"
"<p style=\" margin-top:12px; margin-bottom:6px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt; font-weight:600;\">\320\230\320\275\321\201\321\202\321\200\321\203\320\272\321\206\320\270\321\217 \320\270\321\201\321\202\320\276\321\200\320\270\320\270:</span></p>\n"
"<p style=\" margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt;\">\342\200\242 \320\237\320\276\321\217\320\262\320\273\321\217\320\265\321\202\321\201\321\217 \320\276\320\272\320\275\320\276 \321\201\320\277\321\200\320\260\320\262\320\260 \320\276\321\202 \320\272\320\260\320\273\321\214\320\272\321\203\320\273\321\217\321\202\320\276"
                        "\321\200\320\260</span></p>\n"
"<p style=\" margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt;\">\342\200\242 \320\222 \320\275\320\265\320\263\320\276 \321\201\320\276\321\205\321\200\320\260\320\275\321\217\321\216\321\202\321\201\321\217 \320\267\320\275\320\260\321\207\320\265\320\275\320\270\321\217 \320\264\320\273\321\217 \320\277\320\276\320\262\321\202\320\276\321\200\320\275\320\276\320\263\320\276 \320\270\321\201\320\277\320\276\320\273\321\214\320\267\320\276\320\262\320\260\320\275\320\270\321\217</span></p>\n"
"<p style=\" margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt;\">\342\200\242 \320\234\320\276\320\266\320\275\320\276 \320\276\321\207\320\270\321\201\321\202\320\270\321\202\321\214 \320\262\321\201\320\265 \321\201\320\276\321\205\321\200\320\260\320\275\320\265"
                        "\320\275\320\275\321\213\320\265 \320\267\320\275\320\260\321\207\320\265\320\275\320\270\321\217</span></p>\n"
"<p style=\" margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt;\">\342\200\242 \320\234\320\276\320\266\320\275\320\276 \321\201\320\272\321\200\321\213\321\202\321\214 \320\262\320\270\320\264\320\266\320\265\321\202 \320\275\320\260\320\266\320\260\320\262 \320\272\320\275\320\276\320\277\320\272\321\203 &quot;\320\241\320\272\321\200\321\213\321\202\321\214&quot;</span></p>\n"
"<p style=\" margin-top:12px; margin-bottom:6px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt; font-weight:600;\">\320\223\320\276\321\200\321\217\321\207\320\270\320\265 \320\272\320\273\320\260\320\262\320\270\321\210\320\270:</span></p>\n"
"<p style=\" margin-top:12px; margin-bottom:6px; margin-left:0px; margin-right:0px; -qt"
                        "-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt;\">\342\200\242 Ctrl+S - \321\201\320\276\321\205\321\200\320\260\320\275\320\270\321\202\321\214 \320\267\320\275\320\260\321\207\320\265\320\275\320\270\320\265<br />\342\200\242 Ctrl+R - \320\277\320\276\320\272\320\260\320\267\320\260\321\202\321\214 \320\270\321\201\321\202\320\276\321\200\320\270\321\216<br />\342\200\242 Ctrl+Shift+R - \321\201\320\272\321\200\321\213\321\202\321\214 \320\270\321\201\321\202\320\276\321\200\320\270\321\216<br />\342\200\242 Ctrl+E - \320\276\321\207\320\270\321\201\321\202\320\270\321\202\321\214 \320\270\321\201\321\202\320\276\321\200\320\270\321\216<br />\342\200\242 F5 - \321\201\320\277\321\200\320\260\320\262\320\272\320\260</span></p>\n"
"<p style=\" margin-top:12px; margin-bottom:6px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt; font-weight:600;\">\320\233\320\270\321\206\320\265\320\275"
                        "\320\267\320\270\321\217 \320\270 \321\200\320\260\320\267\321\200\320\260\320\261\320\276\321\202\320\272\320\260:</span><span style=\" font-family:'Sans Serif'; font-size:10pt;\"> </span><a href=\"https://github.com/vpapadopou/qt-simple-calculator\"><span style=\" font-family:'Sans Serif'; font-size:10pt; text-decoration: underline; color:#0066cc;\">https://github.com/vpapadopou/qt-simple-calculator</span></a></p>\n"
"<p style=\" margin-top:0px; margin-bottom:0px; margin-left:0px; margin-right:0px; -qt-block-indent:0; text-indent:0px;\"><span style=\" font-family:'Sans Serif'; font-size:10pt; font-weight:600;\">\320\240\320\265\321\204\320\260\320\272\321\202\320\276\321\200\320\270\320\275\320\263:</span><span style=\" font-family:'Sans Serif'; font-size:10pt;\"> \320\237\320\265\321\200\320\262\320\276\320\271\320\272\320\270\320\275 \320\234\320\260\320\272\321\201\320\270\320\274 \320\230\320\237-315</span></p></body></html>", nullptr));
    } // retranslateUi

};

namespace Ui {
    class Form: public Ui_Form {};
} // namespace Ui

QT_END_NAMESPACE

#endif // UI_FORM_H
